import { html } from 'lit';
import { addDays, compare } from 'temporal-polyfill/fns/PlainDate';
import type { CalendarViewTemplates, DayViewOptions } from '../internal-types.js';
import {
  getCalendarWeeks,
  getDayItemState,
  getDayRenderContext,
  getFirstDayOfWeek,
  getWeekdayNames,
  toIsoDate,
} from '../utility/index.js';
import {
  renderCalendarFooter,
  renderCalendarItem,
  renderCalendarNavigation,
} from './shared.js';

/** Renders the six-week day grid, locale-aware headings, pending range preview, and controls. */
export const renderDayView = (options: DayViewOptions): CalendarViewTemplates => {
  const firstDay = getFirstDayOfWeek(options.locale);
  const weekdays = getWeekdayNames(options.locale, firstDay);
  const weeks = getCalendarWeeks(
    options.viewDate.year,
    options.viewDate.month,
    firstDay,
  );
  const context = getDayRenderContext(options);
  const inRange = (date: (typeof weeks)[number][number]) => {
    const start = context.rangeEnd ? context.rangeStart : context.previewStart;
    const end = context.rangeEnd ?? context.previewEnd;
    return !!start && !!end && compare(date, start) >= 0 && compare(date, end) <= 0;
  };

  return {
    content: html`
      <table class="day-selector" part="day-grid">
        <thead part="weekdays">
          <tr>${weekdays.map(weekday => html`<th part="weekday" scope="col">${weekday}</th>`)}</tr>
        </thead>
        <tbody>
          ${weeks.map(week => html`
            <tr>
              ${week.map((day, index) => {
                const state = getDayItemState(day, context);
                const previous = addDays(day, -1);
                const next = addDays(day, 1);
                const highlighted = (state.rangeInterior || state.rangePreview) && !state.rangeBegin && !state.rangeEnd;
                return html`
                <td class="day-selector__day" part="day-cell">
                  ${renderCalendarItem({
                    ...state,
                    kind: 'day',
                    label: html`
                      <time datetime=${toIsoDate(day)}>
                        ${day.day.toString().padStart(2, '0')}
                      </time>
                    `,
                    rangeFadeEnd: highlighted && inRange(next) && (index === 6 || day.month !== next.month),
                    rangeFadeStart: highlighted && inRange(previous) && (index === 0 || day.month !== previous.month),
                  })}
                </td>
                `;
              })}
            </tr>
          `)}
        </tbody>
      </table>
    `,
    footer: renderCalendarFooter(options),
    header: html`
      <div class="selection-wrapper">
        <div class="header--month-selection header-selection" part="month-navigation">
          ${renderCalendarNavigation(options.monthNavigation)}
        </div>
        <div class="header--year-selection header-selection" part="year-navigation">
          ${renderCalendarNavigation(options.yearNavigation)}
        </div>
      </div>
    `,
  };
};
