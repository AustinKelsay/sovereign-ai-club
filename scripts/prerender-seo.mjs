import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { meetups } from "../src/data.js";
import {
  generateOgImages,
  OG_HEIGHT,
  OG_WIDTH,
  selectMeetupHighlights,
} from "./generate-og-images.mjs";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const repoRoot = path.resolve(__dirname, "..");
const distDir = path.join(repoRoot, "dist");
const wikiManifestPath = path.join(repoRoot, "public", "wiki-manifest.json");
const defaultSiteUrl = (process.env.SITE_URL ?? "https://sovereignai.club").replace(/\/+$/, "");
const defaultOgImage = `${defaultSiteUrl}/og.png`;
const defaultOgImageAlt =
  "Sovereign AI Club — Local AI, open models, and Socratic AI discussions in Austin, TX.";

export function escapeHtml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export function escapeXml(value) {
  return escapeHtml(value).replace(/'/g, "&apos;");
}

export function truncateDescription(text, maxLength = 200) {
  const normalized = String(text ?? "").replace(/\s+/g, " ").trim();
  if (normalized.length <= maxLength) {
    return normalized;
  }

  const sliced = normalized.slice(0, maxLength - 1);
  const lastSpace = sliced.lastIndexOf(" ");
  const cut = lastSpace > maxLength * 0.6 ? sliced.slice(0, lastSpace) : sliced;
  return `${cut.replace(/[.,;:\-–—]+$/, "").trim()}…`;
}

export function buildMeetupSeoMeta(meetup, siteUrl = defaultSiteUrl, ogImagePath = null) {
  const title = `Sovereign AI Club — ${meetup.date}`;
  const url = `${siteUrl}/meetups/${encodeURIComponent(meetup.slug)}`;
  const topicCount =
    (meetup.tracks ?? []).reduce((sum, track) => sum + (track.items?.length ?? 0), 0) +
    (meetup.showcases?.length ?? 0);
  const trackCount = (meetup.tracks?.length ?? 0) + (meetup.showcases?.length ? 1 : 0);

  const countPrefix =
    topicCount > 0
      ? `${topicCount} topic${topicCount === 1 ? "" : "s"} across ${trackCount} track${trackCount === 1 ? "" : "s"}`
      : "";

  const highlights = selectMeetupHighlights(meetup, 3).map((item) => item.title);
  const highlightText = highlights.join(" · ");

  let rawDescription = "";
  if (meetup.event) {
    const place = meetup.event.locationName ? ` at ${meetup.event.locationName}` : "";
    const lead = countPrefix
      ? `${meetup.date}${place} · ${countPrefix}.`
      : `${meetup.date}${place}.`;
    rawDescription = highlightText
      ? `${lead} ${highlightText}`
      : `${lead} ${meetup.event.summary ?? ""}`.trim();
  } else if (topicCount > 0) {
    rawDescription = highlightText
      ? `${meetup.date} meetup archive (${countPrefix}): ${highlightText}`
      : `${meetup.date} meetup archive (${countPrefix}).`;
  } else {
    rawDescription = `${meetup.date} meetup notes, demos, and links from Sovereign AI Club in Austin, TX.`;
  }

  const image = ogImagePath
    ? `${siteUrl}${ogImagePath.startsWith("/") ? ogImagePath : `/${ogImagePath}`}`
    : `${siteUrl}/og/${encodeURIComponent(meetup.slug)}.jpg`;

  return {
    title,
    description: truncateDescription(rawDescription, 190),
    url,
    image,
    imageType: image.includes(".png") ? "image/png" : "image/jpeg",
    imageWidth: String(OG_WIDTH),
    imageHeight: String(OG_HEIGHT),
    imageAlt: `Sovereign AI Club ${meetup.date} topic board card with club poster artwork and top meetup topics.`,
  };
}

export function buildMeetupEventJsonLd(meetup, siteUrl = defaultSiteUrl, ogImage = defaultOgImage) {
  if (!meetup.event) {
    return null;
  }

  const { event } = meetup;
  const url = `${siteUrl}/meetups/${encodeURIComponent(meetup.slug)}`;
  const rsvpUrl = event.listings?.[0]?.href ?? url;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Event",
    name: `${event.title} — ${meetup.date}`,
    description: event.summary,
    startDate: event.startAt,
    endDate: event.endAt,
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    eventStatus: "https://schema.org/EventScheduled",
    isAccessibleForFree: true,
    url,
    image: [ogImage],
    location: {
      "@type": "Place",
      name: event.locationName,
      address: event.locationAddress,
    },
    organizer: {
      "@type": "Organization",
      name: "Sovereign AI Club",
      url: siteUrl,
    },
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
      availability: "https://schema.org/InStock",
      url: rsvpUrl,
    },
  };

  return jsonLd;
}

function replaceMetaContent(html, attrName, attrValue, nextContent) {
  const escapedContent = escapeHtml(nextContent);
  const pattern = new RegExp(
    `(<meta\\b[^>]*\\b${attrName}="${attrValue}"[^>]*\\bcontent=")[^"]*("[^>]*>)`,
    "i",
  );
  if (pattern.test(html)) {
    return html.replace(pattern, `$1${escapedContent}$2`);
  }

  return html.replace(
    "</head>",
    `    <meta ${attrName}="${attrValue}" content="${escapedContent}" />\n  </head>`,
  );
}

export function applySeoToHtml(
  templateHtml,
  {
    title,
    description,
    url,
    image = null,
    imageType = null,
    imageWidth = null,
    imageHeight = null,
    imageAlt = null,
    jsonLd = null,
  },
) {
  let html = templateHtml;

  html = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeHtml(title)}</title>`);

  const canonicalPattern = /<link\b[^>]*\brel="canonical"[^>]*>/i;
  const canonicalTag = `<link rel="canonical" href="${escapeHtml(url)}" />`;
  if (canonicalPattern.test(html)) {
    html = html.replace(canonicalPattern, canonicalTag);
  } else {
    html = html.replace("</head>", `    ${canonicalTag}\n  </head>`);
  }

  html = replaceMetaContent(html, "name", "description", description);
  html = replaceMetaContent(html, "property", "og:url", url);
  html = replaceMetaContent(html, "property", "og:title", title);
  html = replaceMetaContent(html, "property", "og:description", description);
  html = replaceMetaContent(html, "name", "twitter:title", title);
  html = replaceMetaContent(html, "name", "twitter:description", description);

  if (image) {
    html = replaceMetaContent(html, "property", "og:image", image);
    html = replaceMetaContent(html, "name", "twitter:image", image);
  }
  if (imageType) {
    html = replaceMetaContent(html, "property", "og:image:type", imageType);
  }
  if (imageWidth) {
    html = replaceMetaContent(html, "property", "og:image:width", imageWidth);
  }
  if (imageHeight) {
    html = replaceMetaContent(html, "property", "og:image:height", imageHeight);
  }
  if (imageAlt) {
    html = replaceMetaContent(html, "property", "og:image:alt", imageAlt);
    html = replaceMetaContent(html, "name", "twitter:image:alt", imageAlt);
  }

  if (jsonLd) {
    const safeJson = JSON.stringify(jsonLd).replace(/</g, "\\u003c");
    html = html.replace(
      "</head>",
      `    <script type="application/ld+json">${safeJson}</script>\n  </head>`,
    );
  }

  return html;
}

function toIsoDate(value) {
  if (!value) {
    return null;
  }

  const match = String(value).match(/^(\d{4}-\d{2}-\d{2})/);
  return match ? match[1] : null;
}

export function buildSitemapXml(entries) {
  const urls = entries
    .map(({ loc, lastmod }) => {
      const lastmodLine = lastmod ? `\n    <lastmod>${escapeXml(lastmod)}</lastmod>` : "";
      return `  <url>\n    <loc>${escapeXml(loc)}</loc>${lastmodLine}\n  </url>`;
    })
    .join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
}

async function readWikiManifestPages() {
  try {
    const raw = await fs.readFile(wikiManifestPath, "utf8");
    const manifest = JSON.parse(raw);
    return manifest?.pages ?? [];
  } catch (error) {
    if (error?.code === "ENOENT") {
      return [];
    }

    throw error;
  }
}

async function writeRouteHtml(routeSegments, html) {
  const targetDir = path.join(distDir, ...routeSegments);
  await fs.mkdir(targetDir, { recursive: true });
  await fs.writeFile(path.join(targetDir, "index.html"), html, "utf8");
}

export async function prerenderSeo(siteUrl = defaultSiteUrl) {
  const templatePath = path.join(distDir, "index.html");
  const templateHtml = await fs.readFile(templatePath, "utf8");
  const ogManifest = await generateOgImages({ outDir: distDir });

  const defaultCardMeta = {
    image: `${siteUrl}${ogManifest.default.path}`,
    imageType: "image/jpeg",
    imageWidth: String(OG_WIDTH),
    imageHeight: String(OG_HEIGHT),
    imageAlt: defaultOgImageAlt,
  };

  // Update root index.html to use the fresh content-hashed 1200x630 default card
  const rootHtml = applySeoToHtml(templateHtml, {
    title: "Sovereign AI Club",
    description:
      "Sovereign AI Club in Austin, TX — biweekly Socratic discussions of local AI, open models, security, and builder demos.",
    url: `${siteUrl}/`,
    ...defaultCardMeta,
  });
  await fs.writeFile(templatePath, rootHtml, "utf8");

  const staticRoutes = [
    {
      segments: ["calendar"],
      title: "Calendar — Sovereign AI Club",
      description: "Upcoming and past Sovereign AI Club meetups in Austin, TX.",
      url: `${siteUrl}/calendar`,
      ...defaultCardMeta,
    },
    {
      segments: ["wiki"],
      title: "Wiki — Sovereign AI Club",
      description: "Sovereign AI Club knowledge graph of local AI models, tools, security, and meetup history.",
      url: `${siteUrl}/wiki`,
      ...defaultCardMeta,
    },
    {
      segments: ["submit-link"],
      title: "Submit a Link — Sovereign AI Club",
      description: "Suggest a topic or link for the next Sovereign AI Club meetup in Austin, TX.",
      url: `${siteUrl}/submit-link`,
      ...defaultCardMeta,
    },
    {
      segments: ["submit-showcase"],
      title: "Submit a Showcase — Sovereign AI Club",
      description: "Pitch a live demo or local project for the Sovereign AI Club Community Slot.",
      url: `${siteUrl}/submit-showcase`,
      ...defaultCardMeta,
    },
  ];

  await Promise.all(
    staticRoutes.map(({ segments, ...meta }) =>
      writeRouteHtml(segments, applySeoToHtml(templateHtml, meta)),
    ),
  );

  await Promise.all(
    meetups.map((meetup) => {
      const ogEntry = ogManifest.bySlug[meetup.slug];
      const meta = buildMeetupSeoMeta(meetup, siteUrl, ogEntry?.path ?? null);
      const jsonLd = buildMeetupEventJsonLd(meetup, siteUrl, meta.image);
      const html = applySeoToHtml(templateHtml, { ...meta, jsonLd });
      return writeRouteHtml(["meetups", meetup.slug], html);
    }),
  );

  const latestMeetupDate = toIsoDate(meetups[0]?.event?.updatedAt ?? meetups[0]?.slug);
  const wikiPages = await readWikiManifestPages();

  const sitemapEntries = [
    { loc: `${siteUrl}/`, lastmod: latestMeetupDate },
    ...staticRoutes.map((route) => ({ loc: route.url, lastmod: latestMeetupDate })),
    ...meetups.map((meetup) => ({
      loc: `${siteUrl}/meetups/${encodeURIComponent(meetup.slug)}`,
      lastmod: toIsoDate(meetup.event?.updatedAt ?? meetup.slug),
    })),
    ...wikiPages
      .filter((page) => page?.id)
      .sort((a, b) => a.id.localeCompare(b.id))
      .map((page) => ({
        loc: `${siteUrl}/wiki/${encodeURIComponent(page.id)}`,
        lastmod: toIsoDate(page.updated ?? page.created),
      })),
  ];

  await fs.writeFile(path.join(distDir, "sitemap.xml"), buildSitemapXml(sitemapEntries), "utf8");
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  prerenderSeo().catch((error) => {
    console.error(error);
    process.exitCode = 1;
  });
}
