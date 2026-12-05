import { Icon } from "@/components/ui/Icon";
import { dateParts, formatLongDate, formatTime } from "@/lib/dates";
import { SHOW_STATUS_LABEL } from "@/lib/shows";
import type { Show } from "@/types/content";

interface ShowRowProps {
  show: Show;
  /** Past shows are dimmed and drop ticket and detail lines. */
  past?: boolean;
  detailed?: boolean;
}

function TicketAction({ show }: { show: Show }) {
  const label = SHOW_STATUS_LABEL[show.status];
  const linkable = show.ticketUrl && (show.status === "on-sale" || show.status === "few-left");

  if (linkable) {
    return (
      <a
        href={show.ticketUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${label} for ${show.city}, ${formatLongDate(show.date)}`}
        className={`inline-flex min-h-11 items-center gap-2 px-5 font-display text-lg font-extrabold uppercase transition-colors ${
          show.status === "few-left"
            ? "bg-ember text-pine-deep hover:bg-bone"
            : "border-2 border-bone hover:bg-bone hover:text-pine-deep"
        }`}
      >
        {label}
        <Icon name="arrow-up-right" size={18} />
      </a>
    );
  }
  return (
    <span className="inline-flex min-h-11 items-center px-1 font-display text-lg font-extrabold text-bone-dim uppercase">
      {label}
    </span>
  );
}

/** One line of the tour list, styled like the back of a tour shirt. */
export function ShowRow({ show, past = false, detailed = false }: ShowRowProps) {
  const { day, month, weekday, year } = dateParts(show.date);

  return (
    <li
      className={`grid grid-cols-[4.5rem_minmax(0,1fr)] gap-x-5 gap-y-4 border-b border-line py-6 sm:grid-cols-[6rem_minmax(0,1fr)_auto] sm:items-center sm:gap-x-8 ${past ? "opacity-60" : ""}`}
    >
      <time dateTime={show.date} className="flex flex-col font-display leading-none uppercase">
        <span className="text-sm font-bold tracking-wide text-ember">
          {weekday} · {past ? year : month}
        </span>
        <span className="text-6xl font-black sm:text-7xl">{day}</span>
        {past && <span className="text-lg font-bold text-bone-dim">{month}</span>}
      </time>

      <div className="min-w-0">
        <h3 className="text-4xl sm:text-5xl">{show.city}</h3>
        <p className="mt-1 text-lg font-medium">
          {show.venue} <span className="text-bone-dim">· {show.type}</span>
        </p>
        {!past && (
          <p className="mt-2 flex flex-wrap gap-x-5 gap-y-1 text-sm text-bone-dim">
            <span className="inline-flex items-center gap-1.5">
              <Icon name="clock" size={16} />
              {show.doorsTime && `Doors ${formatTime(show.doorsTime)} · `}Show {formatTime(show.startTime)}
            </span>
            {show.mapUrl ? (
              <a
                href={show.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 underline-offset-4 hover:text-ember hover:underline"
              >
                <Icon name="pin" size={16} />
                {show.address}
              </a>
            ) : (
              <span className="inline-flex items-center gap-1.5">
                <Icon name="pin" size={16} />
                {show.address}
              </span>
            )}
          </p>
        )}
        {detailed && !past && (
          <>
            <p className="mt-3 max-w-2xl text-bone/85">{show.description}</p>
            {show.lineup && <p className="mt-1 text-sm text-bone-dim">Line-up: {show.lineup.join(" · ")}</p>}
          </>
        )}
      </div>

      {!past && (
        <div className="col-start-2 sm:col-start-3">
          <TicketAction show={show} />
        </div>
      )}
    </li>
  );
}
