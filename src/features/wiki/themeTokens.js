/**
 * Reads CSS custom properties with fallbacks so graph and legend colors
 * stay on the same token sheet as the stylesheets.
 *
 * Canvas code calls this per frame, so values are cached. The cache is cleared
 * whenever the document theme changes (see `subscribeToThemeChange`).
 */

const DEFAULTS = {
  "--graph-meetup": "#5ccb89",
  "--graph-entity": "#7fa6ff",
  "--graph-concept": "#e3b94d",
  "--graph-comparison": "#f08a8a",
  "--graph-query": "#f2a566",
  "--graph-node-default": "#9fb0a6",
  "--graph-node-selected": "#f2f7f3",
  "--graph-topic-link": "rgba(127, 166, 255, 0.45)",
  "--graph-wiki-link": "rgba(159, 176, 166, 0.22)",
  "--graph-topic-link-selected": "rgba(127, 166, 255, 0.85)",
  "--graph-wiki-link-selected": "rgba(159, 176, 166, 0.85)",
  "--graph-topic-link-dim": "rgba(127, 166, 255, 0.08)",
  "--graph-wiki-link-dim": "rgba(159, 176, 166, 0.08)",
  "--graph-label-bg": "rgba(23, 31, 26, 0.9)",
  "--text": "#e6ede8",
  "--accent": "#5ccb89",
};

/** @type {Map<string, string>} */
const cache = new Map();
/** @type {Map<string, {r: number, g: number, b: number, a: number}>} */
const colorCache = new Map();
/** @type {Set<() => void>} */
const listeners = new Set();
let observersInstalled = false;
let probe = null;

/** Drops every cached token so the next read reflects the live stylesheet. */
export function clearThemeTokenCache() {
  cache.clear();
  colorCache.clear();
}

function notifyThemeChange() {
  clearThemeTokenCache();
  for (const listener of [...listeners]) {
    listener();
  }
}

function installObservers() {
  if (observersInstalled || typeof document === "undefined") {
    return;
  }
  observersInstalled = true;

  if (typeof MutationObserver !== "undefined") {
    new MutationObserver(notifyThemeChange).observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme", "class"],
    });
  }

  if (typeof window !== "undefined" && typeof window.matchMedia === "function") {
    window.matchMedia("(prefers-color-scheme: dark)").addEventListener?.("change", notifyThemeChange);
  }
}

/**
 * Calls `callback` after the theme changed (attribute swap or OS scheme flip).
 * @param {() => void} callback
 * @returns {() => void} Unsubscribe
 */
export function subscribeToThemeChange(callback) {
  installObservers();
  listeners.add(callback);
  return () => listeners.delete(callback);
}

/**
 * Reads a CSS custom property from the document root.
 * @param {string} name Token name including the leading dashes
 * @returns {string} Computed token or the matching fallback
 */
export function readThemeToken(name) {
  if (typeof document !== "undefined") {
    const cached = cache.get(name);
    if (cached) {
      return cached;
    }

    const value = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
    if (value) {
      cache.set(name, value);
      return value;
    }
  }

  const fallback = DEFAULTS[name];
  if (!fallback) {
    throw new Error(`Missing theme token: ${name}`);
  }

  return fallback;
}

const clampByte = (value) => Math.max(0, Math.min(255, Math.round(value)));
const clamp01 = (value) => Math.max(0, Math.min(1, value));

function parseChannel(raw) {
  const value = String(raw).trim();
  return value.endsWith("%") ? (parseFloat(value) / 100) * 255 : parseFloat(value);
}

function parseAlpha(raw) {
  if (raw == null) {
    return 1;
  }
  const value = String(raw).trim();
  const parsed = value.endsWith("%") ? parseFloat(value) / 100 : parseFloat(value);
  return Number.isFinite(parsed) ? clamp01(parsed) : 1;
}

function hslToRgb(h, s, l) {
  const hue = (((h % 360) + 360) % 360) / 360;
  const sat = clamp01(s);
  const light = clamp01(l);
  if (sat === 0) {
    const gray = light * 255;
    return { r: gray, g: gray, b: gray };
  }
  const q = light < 0.5 ? light * (1 + sat) : light + sat - light * sat;
  const p = 2 * light - q;
  const channel = (t) => {
    let value = t;
    if (value < 0) value += 1;
    if (value > 1) value -= 1;
    if (value < 1 / 6) return p + (q - p) * 6 * value;
    if (value < 1 / 2) return q;
    if (value < 2 / 3) return p + (q - p) * (2 / 3 - value) * 6;
    return p;
  };
  return { r: channel(hue + 1 / 3) * 255, g: channel(hue) * 255, b: channel(hue - 1 / 3) * 255 };
}

/**
 * Parses #rgb, #rrggbb, #rrggbbaa, rgb()/rgba(), hsl()/hsla() and `color(srgb r g b / a)`.
 * @param {string} input CSS color string
 * @returns {{ r: number, g: number, b: number, a: number } | null} 0-255 channels, 0-1 alpha
 */
export function parseColor(input) {
  if (typeof input !== "string") {
    return null;
  }
  const value = input.trim().toLowerCase();

  if (value.startsWith("#")) {
    let hex = value.slice(1);
    if (hex.length === 3 || hex.length === 4) {
      hex = [...hex].map((char) => char + char).join("");
    }
    if ((hex.length !== 6 && hex.length !== 8) || /[^0-9a-f]/.test(hex)) {
      return null;
    }
    return {
      r: parseInt(hex.slice(0, 2), 16),
      g: parseInt(hex.slice(2, 4), 16),
      b: parseInt(hex.slice(4, 6), 16),
      a: hex.length === 8 ? parseInt(hex.slice(6, 8), 16) / 255 : 1,
    };
  }

  const match = value.match(/^(rgba?|hsla?|color)\(\s*(.+)\)$/);
  if (!match) {
    return null;
  }

  const [, fn, body] = match;
  const [colorPart, alphaPart] = body.split("/").map((part) => part.trim());
  const parts = colorPart.split(/[\s,]+/).filter(Boolean);

  if (fn === "color") {
    if (parts[0] !== "srgb" || parts.length < 4) {
      return null;
    }
    const channels = parts.slice(1, 4).map(Number);
    if (channels.some((channel) => !Number.isFinite(channel))) {
      return null;
    }
    return {
      r: clampByte(channels[0] * 255),
      g: clampByte(channels[1] * 255),
      b: clampByte(channels[2] * 255),
      a: parseAlpha(alphaPart),
    };
  }

  const trailingAlpha = parts.length > 3 ? parts[3] : null;
  const alpha = parseAlpha(alphaPart ?? trailingAlpha);

  if (fn.startsWith("rgb")) {
    const channels = parts.slice(0, 3).map(parseChannel);
    if (channels.length < 3 || channels.some((channel) => !Number.isFinite(channel))) {
      return null;
    }
    return { r: clampByte(channels[0]), g: clampByte(channels[1]), b: clampByte(channels[2]), a: alpha };
  }

  const hue = parseFloat(parts[0]);
  const saturation = parseFloat(parts[1]) / 100;
  const lightness = parseFloat(parts[2]) / 100;
  if (![hue, saturation, lightness].every(Number.isFinite)) {
    return null;
  }
  const rgb = hslToRgb(hue, saturation, lightness);
  return { r: clampByte(rgb.r), g: clampByte(rgb.g), b: clampByte(rgb.b), a: alpha };
}

/**
 * Resolves a token (including `color-mix()` values) to numeric channels.
 * Uses a hidden probe so the browser does the color math; falls back to parsing
 * the raw token and finally the built-in default.
 * @param {string} name Token name including the leading dashes
 * @returns {{ r: number, g: number, b: number, a: number }}
 */
export function resolveThemeColor(name) {
  const cached = colorCache.get(name);
  if (cached) {
    return cached;
  }

  let resolved = null;
  const isDefined =
    typeof document !== "undefined" &&
    getComputedStyle(document.documentElement).getPropertyValue(name).trim() !== "";
  if (isDefined && document.body) {
    try {
      if (!probe) {
        probe = document.createElement("span");
        probe.setAttribute("aria-hidden", "true");
        probe.style.cssText = "position:absolute;width:0;height:0;visibility:hidden;pointer-events:none";
      }
      if (!probe.isConnected) {
        document.body.appendChild(probe);
      }
      probe.style.color = "";
      probe.style.color = `var(${name})`;
      resolved = parseColor(getComputedStyle(probe).color);
    } catch {
      resolved = null;
    }
  }

  if (!resolved) {
    try {
      resolved = parseColor(readThemeToken(name));
    } catch {
      resolved = null;
    }
  }
  if (!resolved) {
    resolved = parseColor(DEFAULTS[name] ?? "#9fb0a6") ?? { r: 159, g: 176, b: 166, a: 1 };
  }

  colorCache.set(name, resolved);
  return resolved;
}

/** Formats resolved channels as a canvas-ready rgba() string. */
export function formatRgba({ r, g, b }, alpha = 1) {
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}
