"use client";
import Link from "next/link";
import { useState } from "react";
import WizardShell from "@/components/WizardShell";
import { P, Row, Toggle } from "@/components/SetupKit";
import { bedCount, cap, COMMISSION, inr, useListing, ynr } from "@/components/ListingContext";
import { CalendarIcon, CameraIcon, CheckIcon, ChevronRight, FinanceIcon, ImageIcon, PinIcon } from "@/components/Icons";
import { useNav } from "@/lib/useNav";

type R = { k: string; v: string; href: string; required?: boolean };

const POLICY: Record<string, string> = { "1": "Flexible · free until 1 day before", "5": "Moderate · free until 5 days before", "14": "Firm · free until 14 days before", "30": "Strict · free until 30 days before" };
const isMissing = (r: R) => !!r.required && (!r.v || r.v.includes("add "));

export default function ReviewStep() {
  const { data, update } = useListing();
  const { pending, go } = useNav();
  const [done, setDone] = useState(false);
  const a = data.address;
  const price = parseInt(data.price, 10) || 0;
  const beds = data.bedrooms.reduce((n, b) => n + bedCount(b), 0) + data.livingRoomSofa;
  const openLabel = data.openFrom
    ? new Date(data.openFrom + "T00:00").toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })
    : "today";
  const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;

  const sections: { title: string; rows: R[] }[] = [
    {
      title: "Basic information",
      rows: [
        { k: "Property type", v: cap(data.propertyType), href: "/list-property" },
        { k: "How many", v: data.count === "one" ? "One" : `${data.numProperties} (${data.sameAddress ? "same address" : "different addresses"})`, href: "/list-property/count" },
        { k: "Listed elsewhere", v: data.otherSites.filter((s) => s !== "none").join(", ") || "Not listed", href: "/list-property/channels" },
        { k: "Address", v: a ? [a.street, a.unit, a.city, a.postcode, a.country].filter(Boolean).join(", ") : "", href: "/list-property/location", required: true },
        { k: "Channel manager", v: data.channelManager === "yes" ? "Yes" : "No", href: "/list-property/channel-manager" },
      ],
    },
    {
      title: "Photos",
      rows: [{ k: "Photos", v: data.photos.length >= 5 ? `${data.photos.length} uploaded` : data.photos.length ? `${data.photos.length} uploaded — add ${5 - data.photos.length} more` : "", href: "/list-property/photos", required: true }],
    },
    {
      title: "Property setup",
      rows: [
        { k: "Languages", v: data.languages.join(", "), href: "/list-property/languages", required: true },
        { k: "Rooms", v: `${plural(data.bedrooms.length, "bedroom")} · ${plural(beds, "bed")} · ${plural(data.bathrooms, "bathroom")} · ${plural(data.guests, "guest")}`, href: "/list-property/rooms" },
        { k: "Name", v: data.name, href: "/list-property/name", required: true },
        { k: "Amenities", v: data.amenities.length ? `${data.amenities.slice(0, 4).join(", ")}${data.amenities.length > 4 ? ` +${data.amenities.length - 4} more` : ""}` : "None selected", href: "/list-property/amenities" },
        { k: "Breakfast & parking", v: `Breakfast: ${data.breakfast === "no" ? "No" : data.breakfast === "included" ? "Included" : `₹${data.breakfastPrice || 0}/person`} · Parking: ${data.parking === "no" ? "No" : data.parking === "free" ? "Free" : `₹${data.parkingPrice || 0}/day`}`, href: "/list-property/services" },
        { k: "House rules", v: `Check-in ${data.checkInFrom}–${data.checkInUntil} · Check-out ${data.checkOutFrom}–${data.checkOutUntil} · Pets ${ynr(data.pets).toLowerCase()}`, href: "/list-property/rules" },
        { k: "Host profile", v: data.showHostProfile ? data.hostName || "Shown (no name yet)" : "Hidden", href: "/list-property/host" },
      ],
    },
    {
      title: "Pricing and calendar",
      rows: [
        { k: "Booking", v: data.bookingMode === "instant" ? "Instant booking" : "Request to book", href: "/list-property/pricing" },
        { k: "Price per night", v: price ? `${inr(price)}${data.nonRefundable ? ` · non-refundable ${inr(price * (1 - data.nonRefDiscount / 100))}` : ""}` : "", href: "/list-property/pricing/price", required: true },
        { k: "Cancellation", v: POLICY[data.cancellation], href: "/list-property/pricing/cancellation" },
        { k: "Availability", v: `From ${openLabel} · min ${plural(data.minStay, "night")}${data.calendarSync ? " · calendar synced" : ""}`, href: "/list-property/pricing/availability" },
      ],
    },
    {
      title: "Legal information",
      rows: [
        { k: "Owner", v: data.legalName ? `${data.legalName}${data.entity === "business" && data.businessName ? ` · ${data.businessName}` : ""}` : "", href: "/list-property/legal", required: true },
        { k: "GSTIN", v: data.taxNumber || "Not provided", href: "/list-property/legal" },
        { k: "Declarations", v: data.certify && data.acceptTerms ? "Confirmed" : "", href: "/list-property/legal/declaration", required: true },
      ],
    },
  ];

  const required = sections.flatMap((s) => s.rows).filter((r) => r.required);
  const missing = required.filter(isMissing);
  const score = Math.round(((required.length - missing.length) / required.length) * 100);
  const cover = data.photos[0]?.url;

  if (done) {
    return (
      <WizardShell progress={{ current: 6 }}>
        <main className="wz-body">
          <div className="done-hero">
            <div className="badge"><CheckIcon size={48} /></div>
            <p className="eyebrow">Registration complete</p>
            <h1>{data.openNow ? "You're open for bookings!" : "Your listing is ready"}</h1>
            <p>
              {data.name || "Your property"} {data.openNow ? `can be booked from ${openLabel}.` : "is saved. Open it for bookings whenever you're ready."}
              {" "}We&apos;ll email you as soon as your first booking comes in.
            </p>
            <div className="next-list">
              <Link href="/dashboard"><span className="ic"><CalendarIcon size={20} /></span><span className="grow"><b>Check your calendar</b><small>Block dates and adjust prices for busy days</small></span><ChevronRight /></Link>
              <Link href="/dashboard"><span className="ic"><FinanceIcon size={20} /></span><span className="grow"><b>Add payout details</b><small>Tell us where to send your earnings</small></span><ChevronRight /></Link>
              <Link href="/list-property/photos"><span className="ic"><CameraIcon size={20} /></span><span className="grow"><b>Add more photos</b><small>Listings with 20+ photos get more bookings</small></span><ChevronRight /></Link>
            </div>
            <button type="button" className="btn btn-primary" style={{ minWidth: 240 }} disabled={pending} onClick={() => go("/dashboard")}>
              {pending && <span className="spin" />} Go to dashboard
            </button>
          </div>
          <div className="spacer-lg" />
        </main>
      </WizardShell>
    );
  }

  return (
    <WizardShell progress={P.review()}>
      <main className="wz-body">
        <div className="wz-inner wide">
          <p className="eyebrow">Review and complete</p>
          <h1 className="wz-title">Almost done! Check everything looks right</h1>
          <p className="wz-lead">Review your listing details below. You can edit anything now, or later from your dashboard.</p>

          <div className="rv">
            <div className="stack">
              {sections.map((s, i) => {
                const secMissing = s.rows.filter(isMissing).length;
                return (
                  <section key={s.title} className="panel rv-sec">
                    <header>
                      <span className="n">{secMissing ? i + 1 : <CheckIcon size={14} />}</span>
                      <h3>{s.title}</h3>
                      {secMissing ? <span className="pill">{secMissing} to fix</span> : <span className="pill green">Complete</span>}
                    </header>
                    <dl>
                      {s.rows.map((r) => {
                        const miss = isMissing(r);
                        return (
                          <div key={r.k} className={`review-row ${miss ? "missing" : ""}`}>
                            <dt>{r.k}</dt>
                            <dd>{r.v || "Missing — required"}</dd>
                            <Link href={r.href}>{miss ? "Add" : "Edit"}</Link>
                          </div>
                        );
                      })}
                    </dl>
                  </section>
                );
              })}
            </div>

            <aside>
              <section className="panel lp-card" aria-label="Listing preview">
                <div className="img">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  {cover ? <img src={cover} alt="" /> : <ImageIcon size={56} style={{ color: "var(--green-200)" }} />}
                  <span className="pill">Preview</span>
                </div>
                <div className="body">
                  <h3>{data.name || "Your property name"}</h3>
                  <span className="meta" style={{ display: "flex", alignItems: "center", gap: 4 }}>
                    <PinIcon size={13} /> {a?.city ? `${a.city}, ${a.country}` : "Location"}
                  </span>
                  <span className="meta">{cap(data.propertyType)} · {plural(data.guests, "guest")} · {plural(data.bedrooms.length, "bedroom")}</span>
                  {data.highlights.length > 0 && (
                    <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginTop: 6 }}>
                      {data.highlights.map((h) => <span key={h} className="pill green">{h}</span>)}
                    </div>
                  )}
                  <div className="price"><b>{price ? inr(price) : "₹—"}</b><small>/ night</small></div>
                  {price > 0 && <small className="hint">You earn {inr(price * (1 - COMMISSION))} per night</small>}
                </div>
              </section>

              <section className="panel">
                <div className="score">
                  <span className="ring" style={{ ["--p" as string]: score }}><b>{score}%</b></span>
                  <div>
                    <b>{missing.length ? `${plural(missing.length, "item")} left` : "Ready to go live"}</b>
                    <p>{missing.length ? "Complete the required details to finish registration." : "Everything required is filled in."}</p>
                  </div>
                </div>
              </section>

              <section className="panel">
                <Row title="Open for bookings right away" hint={data.openNow ? `Guests can book from ${openLabel}` : "You can open it later from the dashboard"}>
                  <Toggle label="Open for bookings" on={data.openNow} onChange={(v) => update({ openNow: v })} />
                </Row>
              </section>
            </aside>
          </div>
          <div className="spacer-lg" />
        </div>

        <div className="wz-actions">
          <Link href="/list-property/legal/declaration" className="btn btn-ghost">Back</Link>
          {missing.length > 0 && <span className="note">Fix {plural(missing.length, "item")} to complete</span>}
          <button type="button" className="btn btn-amber push" style={{ minWidth: 240 }} disabled={missing.length > 0}
            onClick={() => { setDone(true); window.scrollTo({ top: 0 }); }}>
            {data.openNow ? "Complete & open for bookings" : "Complete registration"}
          </button>
        </div>
      </main>
    </WizardShell>
  );
}
