"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/cn";

/*
  A month calendar for picking the day of a call (inside <BookingDialog />).
  Days before today cannot be picked. `value` and `onChange` use the day as
  "YYYY-MM-DD". Styles are in styles/forms.css.

  Usage:
    <BookingCalendar value={date} onChange={setDate} />
*/
const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

function toKey(date) {
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${date.getFullYear()}-${month}-${day}`;
}

export default function BookingCalendar({ value, onChange, className }) {
  const [today] = useState(() => {
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth(), now.getDate());
  });
  const [month, setMonth] = useState(() => new Date(today.getFullYear(), today.getMonth(), 1));

  const year = month.getFullYear();
  const monthIndex = month.getMonth();
  const dayCount = new Date(year, monthIndex + 1, 0).getDate();
  const days = Array.from({ length: dayCount }, (_, index) => new Date(year, monthIndex, index + 1));
  const isFirstMonth = year === today.getFullYear() && monthIndex === today.getMonth();

  return (
    <div className={cn("booking-calendar", className)}>
      <div className="booking-calendar-head">
        <button
          type="button"
          className="booking-calendar-nav"
          aria-label="Previous month"
          disabled={isFirstMonth}
          onClick={() => setMonth(new Date(year, monthIndex - 1, 1))}
        >
          <ChevronLeft aria-hidden="true" />
        </button>
        <p className="booking-calendar-month" aria-live="polite">
          {month.toLocaleDateString("en-US", { month: "long", year: "numeric" })}
        </p>
        <button
          type="button"
          className="booking-calendar-nav"
          aria-label="Next month"
          onClick={() => setMonth(new Date(year, monthIndex + 1, 1))}
        >
          <ChevronRight aria-hidden="true" />
        </button>
      </div>

      <div className="booking-calendar-grid">
        {WEEKDAYS.map((weekday) => (
          <span key={weekday} className="booking-weekday">
            {weekday}
          </span>
        ))}
        {/* Empty cells so the 1st falls on its weekday. */}
        {Array.from({ length: month.getDay() }, (_, index) => (
          <span key={`empty-${index}`} aria-hidden="true" />
        ))}
        {days.map((day) => {
          const key = toKey(day);
          return (
            <button
              key={key}
              type="button"
              className={cn("booking-day", key === value && "is-selected")}
              aria-pressed={key === value}
              aria-label={day.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" })}
              disabled={day < today}
              onClick={() => onChange(key)}
            >
              {day.getDate()}
            </button>
          );
        })}
      </div>
    </div>
  );
}
