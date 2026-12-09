const MONTH_ABBREVIATIONS = {
  january: "Jan",
  february: "Feb",
  march: "Mar",
  april: "Apr",
  may: "May",
  june: "Jun",
  july: "Jul",
  august: "Aug",
  september: "Sep",
  october: "Oct",
  november: "Nov",
  december: "Dec",
};

const MEETUP_TITLE = /^(?:Sovereign|Austin) AI Club\s*[-–—]\s*([A-Za-z]+)\s+(\d{1,2}),\s*(\d{4})$/;
const SOURCE_RECORD_TITLE =
  /^(?:(?:Sovereign|Austin) AI Club\s*[-–—]\s*)?([A-Za-z]+)\s+(\d{1,2}),\s*(\d{4})(?:\s*[-–—]\s*|\s+)Source Link Records$/i;

function formatShortDate(month, day, year) {
  const abbreviation = MONTH_ABBREVIATIONS[month.toLowerCase()];
  return abbreviation ? `${abbreviation} ${Number(day)}, ${year}` : null;
}

/**
 * A compact label for narrow surfaces (catalog rows, breadcrumbs, switcher):
 * meetups read "Dec 9, 2026" and source records "Dec 9, 2026 sources". Every
 * other page keeps its title. The full title belongs in `title`/aria-label.
 * @param {{ title?: string, type?: string }} page
 */
export function getShortTitle(page) {
  const title = String(page?.title ?? "");

  const meetup = title.match(MEETUP_TITLE);
  if (meetup) {
    const date = formatShortDate(meetup[1], meetup[2], meetup[3]);
    if (date) {
      return date;
    }
  }

  const record = title.match(SOURCE_RECORD_TITLE);
  if (record) {
    const date = formatShortDate(record[1], record[2], record[3]);
    if (date) {
      return `${date} sources`;
    }
  }

  return title;
}
