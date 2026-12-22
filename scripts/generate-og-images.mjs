import crypto from "node:crypto";
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { Resvg } from "@resvg/resvg-js";
import sharp from "sharp";
import { meetups } from "../src/data.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const repoRoot = path.resolve(__dirname, "..");

export const OG_WIDTH = 1200;
export const OG_HEIGHT = 630;

const FONT_FILES = [
  path.join(__dirname, "fonts", "FiraCode-Regular.ttf"),
  path.join(__dirname, "fonts", "FiraCode-SemiBold.ttf"),
  path.join(__dirname, "fonts", "FiraCode-Bold.ttf"),
];

const HERO_POSTER_PATH = path.join(repoRoot, "public", "brand", "hero.png");
const WORDMARK_SVG_PATH = path.join(repoRoot, "public", "brand", "sovereign-ai-club-wordmark.svg");

const TRACK_COLORS = {
  "local-builds-projects": { accent: "#5ccb89", label: "LOCAL BUILDS" },
  "local-builds": { accent: "#5ccb89", label: "LOCAL BUILDS" },
  "agent-infrastructure": { accent: "#7fa6ff", label: "AGENTS" },
  "models-research": { accent: "#e3b94d", label: "MODELS" },
  security: { accent: "#f08a8a", label: "SECURITY" },
  "big-tech-moves": { accent: "#f2a566", label: "BIG TECH" },
  showcase: { accent: "#62c6d8", label: "LIVE DEMO" },
};

function escapeSvg(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function truncateLine(text, maxChars) {
  const clean = String(text ?? "").replace(/\s+/g, " ").trim();
  if (clean.length <= maxChars) return clean;
  const sliced = clean.slice(0, maxChars - 1);
  const lastSpace = sliced.lastIndexOf(" ");
  const cut = lastSpace > maxChars * 0.55 ? sliced.slice(0, lastSpace) : sliced;
  return `${cut.replace(/[.,;:\-–—]+$/, "").trim()}…`;
}

function resolveTrackStyle(trackId = "", trackTitle = "") {
  const id = String(trackId).toLowerCase();
  if (TRACK_COLORS[id]) return TRACK_COLORS[id];
  const title = String(trackTitle).toLowerCase();
  if (title.includes("security")) return TRACK_COLORS.security;
  if (title.includes("model")) return TRACK_COLORS["models-research"];
  if (title.includes("agent")) return TRACK_COLORS["agent-infrastructure"];
  if (title.includes("big tech") || title.includes("platform")) return TRACK_COLORS["big-tech-moves"];
  if (title.includes("local")) return TRACK_COLORS["local-builds"];
  return { accent: "#5ccb89", label: "TOPIC" };
}

function isGenericRoundupOrSlot(item) {
  const title = String(item?.title ?? "").trim().toLowerCase();
  return (
    Boolean(item?.releaseRoundup) ||
    title === "closed model releases" ||
    title === "open model releases" ||
    title === "community slot"
  );
}

/**
 * Selects up to 4 punchy, track-diverse highlights for a meetup's OG card.
 */
export function selectMeetupHighlights(meetup, limit = 4) {
  const candidates = [];

  for (const showcase of meetup.showcases ?? []) {
    if (!showcase?.title || isGenericRoundupOrSlot(showcase)) continue;
    candidates.push({
      title: showcase.title,
      accent: TRACK_COLORS.showcase.accent,
      label: showcase.chip ? String(showcase.chip).toUpperCase().slice(0, 12) : "LIVE DEMO",
      trackKey: "showcase",
      priority: 0,
    });
  }

  for (const track of meetup.tracks ?? []) {
    const style = resolveTrackStyle(track.id, track.title);
    for (const item of track.items ?? []) {
      if (!item?.title) continue;
      const generic = isGenericRoundupOrSlot(item);
      let priority = 3;
      if (item.topStory && !generic) priority = 1;
      else if (!generic) priority = 2;
      else if (item.topStory) priority = 4;
      candidates.push({
        title: item.title,
        accent: style.accent,
        label: style.label,
        trackKey: track.id ?? style.label,
        priority,
      });
    }
  }

  const picked = [];
  const usedTitles = new Set();
  const usedTracks = new Set();

  // Pass 1: pick best unique-track highlights first for visual balance
  const sorted = [...candidates].sort((a, b) => a.priority - b.priority);
  for (const entry of sorted) {
    if (picked.length >= limit) break;
    if (usedTitles.has(entry.title) || usedTracks.has(entry.trackKey)) continue;
    picked.push(entry);
    usedTitles.add(entry.title);
    usedTracks.add(entry.trackKey);
  }

  // Pass 2: fill remaining slots if fewer than limit tracks exist
  for (const entry of sorted) {
    if (picked.length >= limit) break;
    if (usedTitles.has(entry.title)) continue;
    picked.push(entry);
    usedTitles.add(entry.title);
  }

  return picked;
}

function formatEventScheduleLine(meetup) {
  if (!meetup.event) {
    return "Austin, TX · Socratic AI discussion & open archive";
  }

  const parts = [];
  if (meetup.event.startAt && meetup.event.endAt) {
    const start = new Date(meetup.event.startAt);
    const end = new Date(meetup.event.endAt);
    const tz = meetup.event.timezone || "America/Chicago";
    const weekday = new Intl.DateTimeFormat("en-US", { weekday: "short", timeZone: tz }).format(start);
    const startTime = new Intl.DateTimeFormat("en-US", {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
      timeZone: tz,
    })
      .format(start)
      .replace(" PM", "")
      .replace(" AM", "");
    const endTime = new Intl.DateTimeFormat("en-US", {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
      timeZone: tz,
    }).format(end);
    parts.push(`${weekday} · ${startTime}–${endTime}`);
  }

  if (meetup.event.locationName) {
    parts.push(meetup.event.locationName);
  }

  return parts.join(" · ") || "Austin, TX · Bitcoin Park";
}

function extractWordmarkPaths(svgText) {
  const paths = [];
  const regex = /<path\b[^>]*>/gi;
  let match;
  while ((match = regex.exec(svgText)) !== null) {
    paths.push(match[0]);
  }
  return paths.join("\n");
}

function buildBackgroundAndFrame(posterDataUri) {
  // Subtle geometric grid across the dark charcoal/sage canvas
  const gridLines = [];
  for (let x = 64; x < OG_WIDTH; x += 64) {
    gridLines.push(`<line x1="${x}" y1="24" x2="${x}" y2="606" stroke="#e6ede8" stroke-opacity="0.035" stroke-width="1"/>`);
  }
  for (let y = 64; y < OG_HEIGHT; y += 64) {
    gridLines.push(`<line x1="24" y1="${y}" x2="1176" y2="${y}" stroke="#e6ede8" stroke-opacity="0.035" stroke-width="1"/>`);
  }

  return `
  <defs>
    <linearGradient id="bgGrad" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#141d18"/>
      <stop offset="50%" stop-color="#101713"/>
      <stop offset="100%" stop-color="#0a0e0c"/>
    </linearGradient>
    <radialGradient id="glowLeft" cx="0.12" cy="0.08" r="0.68">
      <stop offset="0%" stop-color="#1f3d2d" stop-opacity="0.9"/>
      <stop offset="100%" stop-color="#1f3d2d" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="glowRight" cx="0.88" cy="0.58" r="0.55">
      <stop offset="0%" stop-color="#27503a" stop-opacity="0.8"/>
      <stop offset="100%" stop-color="#1f3d2d" stop-opacity="0"/>
    </radialGradient>
    <clipPath id="posterClip">
      <rect x="768" y="72" width="376" height="486" rx="4"/>
    </clipPath>
  </defs>

  <rect width="${OG_WIDTH}" height="${OG_HEIGHT}" fill="url(#bgGrad)"/>
  <rect width="${OG_WIDTH}" height="${OG_HEIGHT}" fill="url(#glowLeft)"/>
  <rect width="${OG_WIDTH}" height="${OG_HEIGHT}" fill="url(#glowRight)"/>
  ${gridLines.join("\n  ")}

  <!-- Outer hairline border and registration corners -->
  <rect x="24" y="24" width="1152" height="582" fill="none" stroke="#e6ede8" stroke-opacity="0.15" stroke-width="1"/>
  <path d="M24 44 V24 H44 M1156 24 H1176 V44 M24 586 V606 H44 M1156 606 H1176 V586" fill="none" stroke="#5ccb89" stroke-width="2"/>

  <!-- Right poster card with hard offset shadow -->
  <rect x="775" y="79" width="376" height="486" rx="4" fill="#070a08" fill-opacity="0.72"/>
  <rect x="773" y="77" width="376" height="486" rx="4" fill="none" stroke="#5ccb89" stroke-opacity="0.22" stroke-width="1"/>
  <image href="${posterDataUri}" x="768" y="72" width="376" height="486" preserveAspectRatio="xMidYMid slice" clip-path="url(#posterClip)"/>
  <rect x="768" y="72" width="376" height="486" rx="4" fill="none" stroke="#e6ede8" stroke-opacity="0.24" stroke-width="1.5"/>
  `;
}

export function buildMeetupOgSvg(meetup, { meetupNumber, posterDataUri, wordmarkPaths }) {
  const topicCount =
    (meetup.tracks ?? []).reduce((sum, track) => sum + (track.items?.length ?? 0), 0) +
    (meetup.showcases?.length ?? 0);
  const trackCount = (meetup.tracks?.length ?? 0) + (meetup.showcases?.length ? 1 : 0);
  const highlights = selectMeetupHighlights(meetup, 4);
  const scheduleLine = formatEventScheduleLine(meetup);
  const badgeText = meetupNumber ? `MEETUP #${meetupNumber}` : "MEETUP";
  const statusBadge = meetup.event ? "FREE · IN PERSON" : "ARCHIVE";
  const eyebrow =
    topicCount > 0
      ? `ON THE BOARD · ${topicCount} TOPICS · ${trackCount} TRACKS`
      : "SOCRATIC AI DISCUSSION · AUSTIN, TX";

  const highlightRows = highlights
    .map((item, index) => {
      const y = 298 + index * 58;
      const titleText = escapeSvg(truncateLine(item.title, 66));
      const labelText = escapeSvg(item.label);
      return `
  <g transform="translate(56, ${y})">
    <rect x="0" y="0" width="668" height="48" rx="3" fill="#171f1a" fill-opacity="0.92" stroke="#e6ede8" stroke-opacity="0.12" stroke-width="1"/>
    <rect x="0" y="0" width="4" height="48" rx="1" fill="${item.accent}"/>
    <text x="18" y="18" fill="${item.accent}" font-family="Fira Code" font-size="11" font-weight="700" letter-spacing="1.2">${labelText}</text>
    <text x="18" y="38" fill="#e6ede8" font-family="Fira Code" font-size="15" font-weight="600">${titleText}</text>
  </g>`;
    })
    .join("\n");

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${OG_WIDTH}" height="${OG_HEIGHT}" viewBox="0 0 ${OG_WIDTH} ${OG_HEIGHT}">
  ${buildBackgroundAndFrame(posterDataUri)}

  <!-- Top wordmark + badges -->
  <g transform="translate(56, 56) scale(0.22)">
    ${wordmarkPaths}
  </g>

  <g transform="translate(340, 62)">
    <rect x="0" y="0" width="${badgeText.length * 10 + 28}" height="32" rx="3" fill="#5ccb89" fill-opacity="0.14" stroke="#5ccb89" stroke-opacity="0.65" stroke-width="1.2"/>
    <text x="14" y="21" fill="#5ccb89" font-family="Fira Code" font-size="13" font-weight="700" letter-spacing="1">${escapeSvg(badgeText)}</text>
  </g>

  <g transform="translate(${352 + badgeText.length * 10 + 28}, 62)">
    <rect x="0" y="0" width="${statusBadge.length * 9 + 24}" height="32" rx="3" fill="#171f1a" stroke="#e6ede8" stroke-opacity="0.22" stroke-width="1"/>
    <text x="12" y="21" fill="#b6c3ba" font-family="Fira Code" font-size="12" font-weight="600" letter-spacing="0.8">${escapeSvg(statusBadge)}</text>
  </g>

  <!-- Date & venue header -->
  <text x="56" y="184" fill="#e6ede8" font-family="Fira Code" font-size="40" font-weight="700">${escapeSvg(meetup.date)}</text>
  <text x="56" y="218" fill="#93a298" font-family="Fira Code" font-size="17" font-weight="400">${escapeSvg(truncateLine(scheduleLine, 56))}</text>

  <!-- Divider -->
  <line x1="56" y1="244" x2="724" y2="244" stroke="#e6ede8" stroke-opacity="0.16" stroke-width="1"/>

  <!-- Section eyebrow -->
  <text x="56" y="278" fill="#5ccb89" font-family="Fira Code" font-size="13" font-weight="700" letter-spacing="1.6">${escapeSvg(eyebrow)}</text>

  <!-- Highlight cards -->
  ${highlightRows}

  <!-- Footer -->
  <line x1="56" y1="544" x2="724" y2="544" stroke="#e6ede8" stroke-opacity="0.12" stroke-width="1"/>
  <text x="56" y="576" fill="#5ccb89" font-family="Fira Code" font-size="15" font-weight="600">sovereignai.club/meetups/${escapeSvg(meetup.slug)}</text>
  <text x="724" y="576" text-anchor="end" fill="#93a298" font-family="Fira Code" font-size="13" font-weight="400" letter-spacing="1">LOCAL AI · OPEN MODELS</text>
</svg>`;
}

export function buildDefaultOgSvg({ meetupCount, posterDataUri, wordmarkPaths }) {
  const pills = [
    { text: "LOCAL AI", color: "#5ccb89", x: 0, w: 112 },
    { text: "OPEN MODELS", color: "#e3b94d", x: 124, w: 146 },
    { text: "AGENT INFRA", color: "#7fa6ff", x: 282, w: 144 },
    { text: "SECURITY", color: "#f08a8a", x: 438, w: 114 },
  ];

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${OG_WIDTH}" height="${OG_HEIGHT}" viewBox="0 0 ${OG_WIDTH} ${OG_HEIGHT}">
  ${buildBackgroundAndFrame(posterDataUri)}

  <!-- Large wordmark -->
  <g transform="translate(56, 76) scale(0.38)">
    ${wordmarkPaths}
  </g>

  <!-- Badge -->
  <g transform="translate(56, 236)">
    <rect x="0" y="0" width="336" height="34" rx="3" fill="#5ccb89" fill-opacity="0.14" stroke="#5ccb89" stroke-opacity="0.65" stroke-width="1.2"/>
    <text x="16" y="22" fill="#5ccb89" font-family="Fira Code" font-size="13" font-weight="700" letter-spacing="1.2">AUSTIN, TX · BITCOIN PARK · FREE</text>
  </g>

  <!-- Tagline -->
  <text x="56" y="328" fill="#e6ede8" font-family="Fira Code" font-size="28" font-weight="700">Socratic AI news, research,</text>
  <text x="56" y="366" fill="#e6ede8" font-family="Fira Code" font-size="28" font-weight="700">and local builds.</text>
  <text x="56" y="414" fill="#93a298" font-family="Fira Code" font-size="16" font-weight="400">Twice a month · Wednesdays 5:30–7:30 PM CST</text>

  <!-- Track pills -->
  <g transform="translate(56, 452)">
    ${pills
      .map(
        (p) => `
    <rect x="${p.x}" y="0" width="${p.w}" height="34" rx="3" fill="#171f1a" stroke="${p.color}" stroke-opacity="0.55" stroke-width="1.2"/>
    <text x="${p.x + p.w / 2}" y="22" text-anchor="middle" fill="${p.color}" font-family="Fira Code" font-size="12" font-weight="700" letter-spacing="1">${p.text}</text>`,
      )
      .join("")}
  </g>

  <!-- Footer -->
  <line x1="56" y1="544" x2="724" y2="544" stroke="#e6ede8" stroke-opacity="0.14" stroke-width="1"/>
  <text x="56" y="576" fill="#5ccb89" font-family="Fira Code" font-size="16" font-weight="600">sovereignai.club</text>
  <text x="724" y="576" text-anchor="end" fill="#93a298" font-family="Fira Code" font-size="13" font-weight="400" letter-spacing="1">${meetupCount} MEETUPS · OPEN WIKI ARCHIVE</text>
</svg>`;
}

async function renderSvgToJpeg(svgString) {
  const resvg = new Resvg(svgString, {
    fitTo: { mode: "width", value: OG_WIDTH },
    font: {
      fontFiles: FONT_FILES,
      loadSystemFonts: false,
      defaultFontFamily: "Fira Code",
    },
  });
  const pngBuffer = resvg.render().asPng();
  return sharp(pngBuffer).jpeg({ quality: 90, mozjpeg: true }).toBuffer();
}

async function renderSvgToOptimizedPng(svgString) {
  const resvg = new Resvg(svgString, {
    fitTo: { mode: "width", value: OG_WIDTH },
    font: {
      fontFiles: FONT_FILES,
      loadSystemFonts: false,
      defaultFontFamily: "Fira Code",
    },
  });
  const pngBuffer = resvg.render().asPng();
  return sharp(pngBuffer).png({ compressionLevel: 9, palette: true, quality: 90 }).toBuffer();
}

function shortHash(buffer) {
  return crypto.createHash("sha256").update(buffer).digest("hex").slice(0, 10);
}

/**
 * Generates 1200x630 OG cards into `<outDir>/og/` and returns a map of
 * relative URLs with content-hash cache busters (`default` + each meetup slug).
 */
export async function generateOgImages({
  outDir = path.join(repoRoot, "dist"),
  writePublicFallback = false,
} = {}) {
  const [posterBuffer, wordmarkSvg] = await Promise.all([
    sharp(HERO_POSTER_PATH)
      .resize(752, 972, { fit: "cover" })
      .jpeg({ quality: 88, mozjpeg: true })
      .toBuffer(),
    fs.readFile(WORDMARK_SVG_PATH, "utf8"),
  ]);

  const posterDataUri = `data:image/jpeg;base64,${posterBuffer.toString("base64")}`;
  const wordmarkPaths = extractWordmarkPaths(wordmarkSvg);

  const ogDir = path.join(outDir, "og");
  await fs.mkdir(ogDir, { recursive: true });

  const defaultSvg = buildDefaultOgSvg({
    meetupCount: meetups.length,
    posterDataUri,
    wordmarkPaths,
  });
  const defaultJpg = await renderSvgToJpeg(defaultSvg);
  const defaultHash = shortHash(defaultJpg);
  await fs.writeFile(path.join(ogDir, "default.jpg"), defaultJpg);

  let publicFallbackHash = defaultHash;
  if (writePublicFallback) {
    const fallbackPng = await renderSvgToOptimizedPng(defaultSvg);
    publicFallbackHash = shortHash(fallbackPng);
    await fs.writeFile(path.join(repoRoot, "public", "og.png"), fallbackPng);
  }

  const bySlug = {};
  const totalMeetups = meetups.length;

  await Promise.all(
    meetups.map(async (meetup, index) => {
      const meetupNumber = totalMeetups - index;
      const svg = buildMeetupOgSvg(meetup, {
        meetupNumber,
        posterDataUri,
        wordmarkPaths,
      });
      const jpg = await renderSvgToJpeg(svg);
      const hash = shortHash(jpg);
      const filename = `${meetup.slug}.jpg`;
      await fs.writeFile(path.join(ogDir, filename), jpg);
      bySlug[meetup.slug] = {
        path: `/og/${filename}?v=${hash}`,
        hash,
        bytes: jpg.length,
      };
    }),
  );

  return {
    default: {
      path: `/og/default.jpg?v=${defaultHash}`,
      hash: defaultHash,
      bytes: defaultJpg.length,
    },
    publicFallbackHash,
    bySlug,
  };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const writePublicFallback = process.argv.includes("--write-public");
  generateOgImages({ writePublicFallback })
    .then((result) => {
      const slugs = Object.keys(result.bySlug);
      const sample = result.bySlug[meetups[0]?.slug];
      console.log(
        `Generated ${slugs.length + 1} OG cards (default: ${(result.default.bytes / 1024).toFixed(1)} KB, latest meetup: ${sample ? (sample.bytes / 1024).toFixed(1) : "?"} KB).`,
      );
    })
    .catch((error) => {
      console.error(error);
      process.exitCode = 1;
    });
}
