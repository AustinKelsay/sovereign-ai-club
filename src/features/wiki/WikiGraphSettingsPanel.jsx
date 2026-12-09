import { useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import { MEETUP_MODES, SETTING_RANGES } from "./wikiGraphSettings.js";

const MEETUP_LABELS = { off: "Off", links: "Links", nodes: "Nodes" };
const MEETUP_HINTS = {
  off: "Hide meetup nodes and their links",
  links: "Show meetups; topic links stay faint and weak",
  nodes: "Show meetup nodes without their topic links",
};

/**
 * Segmented radio group with APG keyboard behavior: one tab stop (the checked option),
 * arrow keys move and select, Home/End jump to the ends.
 * @param {{ label: string, options: { value: string, label: string, title?: string }[], value: string, onChange: (value: string) => void, className?: string, caption?: string }} props
 */
function SegmentedRadioGroup({ label, caption, options, value, onChange, className = "" }) {
  const optionRefs = useRef([]);
  const tabStop = options.some((option) => option.value === value) ? value : options[0]?.value;

  const onKeyDown = (event) => {
    const keys = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 };
    const count = options.length;
    const current = options.findIndex((option) => option.value === tabStop);
    let next = -1;
    if (event.key in keys) next = (current + keys[event.key] + count) % count;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = count - 1;
    if (next < 0) return;
    event.preventDefault();
    event.stopPropagation();
    onChange(options[next].value);
    optionRefs.current[next]?.focus();
  };

  return (
    <div className={`wiki-graph-segmented ${className}`.trim()} role="radiogroup" aria-label={label}>
      <span className="wiki-graph-segmented-label" aria-hidden="true">{caption ?? label}</span>
      {options.map((option, index) => (
        <button
          key={option.value}
          ref={(element) => {
            optionRefs.current[index] = element;
          }}
          type="button"
          role="radio"
          aria-checked={value === option.value}
          tabIndex={option.value === tabStop ? 0 : -1}
          title={option.title}
          className="wiki-graph-segmented-option"
          data-active={value === option.value}
          onClick={() => onChange(option.value)}
          onKeyDown={onKeyDown}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}

const MEETUP_OPTIONS = MEETUP_MODES.map((mode) => ({
  value: mode,
  label: MEETUP_LABELS[mode],
  title: MEETUP_HINTS[mode],
}));
const COLOR_BY_OPTIONS = [
  { value: "type", label: "Type" },
  { value: "tag", label: "Tag" },
];

/** Segmented Off / Links / Nodes control for how meetups appear in the map. */
export function MeetupModeControl({ value, onChange, className = "" }) {
  return (
    <SegmentedRadioGroup
      label="Meetups"
      options={MEETUP_OPTIONS}
      value={value}
      onChange={onChange}
      className={className}
    />
  );
}

function Slider({ label, name, value, onChange, format }) {
  const id = useId();
  const range = SETTING_RANGES[name];
  return (
    <div className="wiki-graph-field">
      <label htmlFor={id}>
        <span>{label}</span>
        <output htmlFor={id}>{format ? format(value) : value}</output>
      </label>
      <input
        id={id}
        type="range"
        min={range.min}
        max={range.max}
        step={range.step}
        value={value}
        onChange={(event) => onChange({ [name]: Number(event.target.value) })}
      />
    </div>
  );
}

function Toggle({ label, checked, onChange }) {
  return (
    <label className="wiki-graph-check">
      <input type="checkbox" checked={checked} onChange={(event) => onChange(event.target.checked)} />
      <span>{label}</span>
    </label>
  );
}

/**
 * Obsidian-style collapsible graph settings: Filters, Groups, Display, Forces.
 * @param {{ settings: object, onChange: (patch: object) => void, onReset: () => void, groups: { tag: string, count: number, color: string }[], matchCount: number, searchInputRef: object, pinnedCount: number, onUnpinAll: () => void, idPrefix?: string }} props
 */
export function WikiGraphSettingsPanel({
  settings,
  onChange,
  onReset,
  groups,
  matchCount,
  searchInputRef,
  searchFocusTick = 0,
  pinnedCount,
  onUnpinAll,
  onFocusFirstMatch,
}) {
  const panelId = useId();
  const open = settings.panelOpen;
  const [filtersOpen, setFiltersOpen] = useState(true);
  const handledFocusTick = useRef(0);

  // "/" asks for Search: reopen Filters first (focus() is a no-op inside a closed <details>)
  useLayoutEffect(() => {
    if (searchFocusTick > 0) setFiltersOpen(true);
  }, [searchFocusTick]);
  useEffect(() => {
    if (searchFocusTick > handledFocusTick.current && open && filtersOpen) {
      handledFocusTick.current = searchFocusTick;
      searchInputRef?.current?.focus();
    }
  }, [searchFocusTick, open, filtersOpen, searchInputRef]);

  return (
    <div className="wiki-graph-settings" data-open={open}>
      <button
        type="button"
        className="wiki-graph-settings-toggle"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => onChange({ panelOpen: !open })}
      >
        <span aria-hidden="true">{open ? "▾" : "▸"}</span> Settings
      </button>

      <div
        id={panelId}
        className="wiki-graph-settings-panel"
        role="group"
        aria-label="Graph settings"
        hidden={!open}
      >
        <div className="wiki-graph-settings-head">
          <strong>Graph settings</strong>
          <button type="button" className="wiki-graph-link-button" onClick={onReset}>
            Reset
          </button>
          <button
            type="button"
            className="wiki-graph-link-button wiki-graph-settings-close"
            onClick={() => onChange({ panelOpen: false })}
            aria-label="Collapse graph settings"
          >
            Hide
          </button>
        </div>

        <details
          open={filtersOpen}
          onToggle={(event) => setFiltersOpen(event.currentTarget.open)}
          className="wiki-graph-section"
        >
          <summary>Filters</summary>
          <div className="wiki-graph-field wiki-graph-search">
            <label htmlFor={`${panelId}-search`}>
              <span>Search</span>
              <output>{settings.search ? `${matchCount} match${matchCount === 1 ? "" : "es"}` : "/"}</output>
            </label>
            <input
              id={`${panelId}-search`}
              ref={searchInputRef}
              type="search"
              placeholder="Highlight nodes…"
              autoComplete="off"
              spellCheck="false"
              value={settings.search}
              onChange={(event) => onChange({ search: event.target.value })}
              onKeyDown={(event) => {
                if (event.key === "Enter") {
                  event.preventDefault();
                  onFocusFirstMatch?.();
                }
              }}
            />
          </div>
          <Toggle label="Show orphans" checked={settings.showOrphans} onChange={(value) => onChange({ showOrphans: value })} />
          <Toggle label="Wiki links" checked={settings.showWikiLinks} onChange={(value) => onChange({ showWikiLinks: value })} />
          <Toggle label="Topic links" checked={settings.showTopicLinks} onChange={(value) => onChange({ showTopicLinks: value })} />
          <MeetupModeControl value={settings.meetups} onChange={(meetups) => onChange({ meetups })} />
        </details>

        <details className="wiki-graph-section">
          <summary>Groups</summary>
          <SegmentedRadioGroup
            label="Color nodes by"
            caption="Color by"
            options={COLOR_BY_OPTIONS}
            value={settings.colorBy}
            onChange={(colorBy) => onChange({ colorBy })}
          />
          {settings.colorBy === "tag" ? (
            <ul className="wiki-graph-groups">
              {groups.map((group) => (
                <li key={group.tag}>
                  <span className="wiki-graph-legend-dot" style={{ backgroundColor: group.color }} aria-hidden="true" />
                  {group.tag}
                  <em>{group.count}</em>
                </li>
              ))}
            </ul>
          ) : (
            <p className="wiki-graph-hint">Colors follow the type legend above.</p>
          )}
        </details>

        <details className="wiki-graph-section">
          <summary>Display</summary>
          <Toggle label="Arrows" checked={settings.arrows} onChange={(value) => onChange({ arrows: value })} />
          <Toggle label="Animate" checked={settings.animate} onChange={(value) => onChange({ animate: value })} />
          <Slider label="Text fade threshold" name="textFade" value={settings.textFade} onChange={onChange} format={(v) => v.toFixed(2)} />
          <Slider label="Node size" name="nodeSize" value={settings.nodeSize} onChange={onChange} format={(v) => `${v.toFixed(2)}×`} />
          <Slider label="Link thickness" name="linkThickness" value={settings.linkThickness} onChange={onChange} format={(v) => `${v.toFixed(1)}×`} />
        </details>

        <details className="wiki-graph-section">
          <summary>Forces</summary>
          <Slider label="Center force" name="center" value={settings.center} onChange={onChange} format={(v) => v.toFixed(2)} />
          <Slider label="Repel force" name="repel" value={settings.repel} onChange={onChange} format={(v) => v.toFixed(1)} />
          <Slider label="Link force" name="linkForce" value={settings.linkForce} onChange={onChange} format={(v) => v.toFixed(2)} />
          <Slider label="Link distance" name="linkDistance" value={settings.linkDistance} onChange={onChange} format={(v) => String(Math.round(v))} />
          {pinnedCount > 0 ? (
            <button type="button" className="wiki-graph-link-button" onClick={onUnpinAll}>
              Unpin {pinnedCount} pinned node{pinnedCount === 1 ? "" : "s"}
            </button>
          ) : null}
        </details>
      </div>
    </div>
  );
}
