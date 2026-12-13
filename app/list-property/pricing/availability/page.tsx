"use client";
import { useState } from "react";
import { Counter, P, Row, Step, Toggle } from "@/components/SetupKit";
import { useListing, type Listing } from "@/components/ListingContext";
import { ChevronLeft, ChevronRight } from "@/components/Icons";

const iso = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const DOW = ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"];

export default function AvailabilityStep() {
  const { data, update } = useListing();
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const todayIso = iso(today);
  const openFrom = data.openFrom || todayIso;
  const [offset, setOffset] = useState(0);

  const first = new Date(today.getFullYear(), today.getMonth() + offset, 1);
  const lead = (first.getDay() + 6) % 7;
  const days = new Date(first.getFullYear(), first.getMonth() + 1, 0).getDate();
  const monthName = first.toLocaleDateString("en-IN", { month: "long", year: "numeric" });
  const openLabel = new Date(openFrom + "T00:00").toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });
  const badUrl = data.calendarSync && data.icalUrl !== "" && !/^https?:\/\/\S+\.\S+/.test(data.icalUrl);

  return (
    <Step
      progress={P.pricing(3)} eyebrow="Pricing and calendar"
      title="When can guests start booking?"
      lead="Pick the first date you can host. You can block dates any time from your calendar."
      back="/list-property/pricing/cancellation" next="/list-property/legal"
      label="Continue to legal info" disabled={badUrl}
      aside={
        <section className="panel">
          <h3 style={{ marginBottom: 6 }}>Open for bookings from</h3>
          <p style={{ fontSize: 20, fontWeight: 800, color: "var(--green-800)" }}>{openLabel}</p>
          <p className="hint" style={{ marginTop: 6 }}>
            Bookable up to {data.bookAhead} days ahead · minimum {data.minStay} night{data.minStay === 1 ? "" : "s"}
          </p>
        </section>
      }
    >
      <section className="panel">
        <div className="month-head">
          <h3>{monthName}</h3>
          <button type="button" aria-label="Previous month" disabled={offset === 0} onClick={() => setOffset(offset - 1)}><ChevronLeft size={16} /></button>
          <button type="button" aria-label="Next month" disabled={offset >= 11} onClick={() => setOffset(offset + 1)}><ChevronRight size={16} /></button>
        </div>
        <div className="month">
          {DOW.map((d) => <span key={d} className="dow">{d}</span>)}
          {Array.from({ length: lead }).map((_, i) => <span key={`l${i}`} />)}
          {Array.from({ length: days }).map((_, i) => {
            const d = new Date(first.getFullYear(), first.getMonth(), i + 1);
            const k = iso(d);
            const past = d < today;
            const cls = [k === openFrom ? "start" : "", !past && k < openFrom ? "closed" : "", k === todayIso ? "today" : ""].join(" ");
            return (
              <button key={k} type="button" disabled={past} className={cls} aria-pressed={k === openFrom}
                aria-label={`${d.toDateString()}${k === openFrom ? ", first bookable date" : ""}`}
                onClick={() => update({ openFrom: k })}>
                {i + 1}
              </button>
            );
          })}
        </div>
        <div className="cal-legend">
          <span><i style={{ background: "var(--green-800)" }} />First bookable date</span>
          <span><i style={{ background: "var(--green-50)", border: "1px solid var(--green-200)" }} />Open</span>
          <span><i style={{ background: "repeating-linear-gradient(135deg,#f1ece2 0 3px,#e9e2d4 3px 6px)" }} />Closed</span>
        </div>
      </section>

      <section className="panel">
        <Row title="How far ahead can guests book?">
          <select className="select" style={{ width: 150 }} aria-label="Booking window" value={data.bookAhead}
            onChange={(e) => update({ bookAhead: e.target.value as Listing["bookAhead"] })}>
            <option value="90">3 months</option><option value="180">6 months</option>
            <option value="365">1 year</option><option value="500">16 months</option>
          </select>
        </Row>
        <Row title="Minimum stay" hint="Nights per booking">
          <Counter label="Minimum nights" value={data.minStay} min={1} max={30} onChange={(v) => update({ minStay: v })} />
        </Row>
        <Row title="Sync with another calendar" hint="Import bookings from Airbnb, Google Calendar and others via iCal">
          <Toggle label="Calendar sync" on={data.calendarSync} onChange={(v) => update({ calendarSync: v })} />
        </Row>
        {data.calendarSync && (
          <div className="field" style={{ margin: "14px 0 0" }}>
            <label htmlFor="ical">iCal link</label>
            <input id="ical" className={`input ${badUrl ? "input-error" : ""}`} placeholder="https://…/calendar.ics"
              value={data.icalUrl} onChange={(e) => update({ icalUrl: e.target.value.trim() })} />
            {badUrl ? <span className="error-text">Enter a valid link starting with https://</span> : <span className="hint">Bookings sync every 2 hours. You can skip this and add it later.</span>}
          </div>
        )}
      </section>
    </Step>
  );
}
