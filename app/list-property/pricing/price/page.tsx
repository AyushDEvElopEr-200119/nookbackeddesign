"use client";
import { P, Row, Step, Toggle } from "@/components/SetupKit";
import { COMMISSION, inr, useListing } from "@/components/ListingContext";
import { InfoIcon } from "@/components/Icons";
import { BRAND } from "@/lib/brand";

export default function PriceStep() {
  const { data, update } = useListing();
  const price = parseInt(data.price, 10) || 0;
  const suggested = 1800 + data.guests * 400 + data.bedrooms.length * 600;
  const commission = price * COMMISSION;
  const nonRefPrice = price * (1 - data.nonRefDiscount / 100);
  const weekly = price * 7 * (1 - data.weeklyDiscount / 100);
  const tooLow = price > 0 && price < 300;

  return (
    <Step
      progress={P.pricing(1)} eyebrow="Pricing and calendar"
      title="How much do you want to charge per night?"
      lead={`This is the price for up to ${data.guests} guest${data.guests === 1 ? "" : "s"}, including taxes. You can change it any time.`}
      back="/list-property/pricing" next="/list-property/pricing/cancellation"
      disabled={!price || tooLow}
      aside={
        <section className="panel">
          <h3 style={{ marginBottom: 14 }}>Your earnings per night</h3>
          <div className="earn">
            <div><span>Guest pays</span><b>{inr(price)}</b></div>
            <div><span>{Math.round(COMMISSION * 100)}% {BRAND} commission</span><b>− {inr(commission)}</b></div>
            <div className="total"><span>You earn</span><b>{inr(price - commission)}</b></div>
          </div>
          <p className="hint" style={{ marginTop: 14 }}>
            Commission covers guest support, payment processing and marketing your listing.
          </p>
        </section>
      }
    >
      <section className="panel">
        <div className="field" style={{ margin: 0 }}>
          <label htmlFor="price">Price guests pay per night</label>
          <div className="money xl">
            <span>₹</span>
            <input id="price" className="input" inputMode="numeric" placeholder="0" autoFocus
              value={data.price} onChange={(e) => update({ price: e.target.value.replace(/[^\d]/g, "") })} />
            <em>INR</em>
          </div>
          {tooLow && <span className="error-text">Set a price of at least ₹300</span>}
        </div>
        <div className="suggest-price" style={{ marginTop: 14 }}>
          <InfoIcon size={22} />
          <span style={{ flex: 1 }}>Similar places nearby charge around <b>{inr(suggested)}</b> per night.</span>
          <button type="button" className="btn btn-ghost btn-sm" onClick={() => update({ price: String(suggested) })}>Use this</button>
        </div>
      </section>

      <section className="panel">
        <Row title="Offer a non-refundable rate" hint={price ? `Guests pay ${inr(nonRefPrice)} and can't cancel for free` : "A cheaper rate guests can't cancel for free"}>
          <Toggle label="Non-refundable rate" on={data.nonRefundable} onChange={(v) => update({ nonRefundable: v })} />
        </Row>
        {data.nonRefundable && (
          <div style={{ padding: "4px 0 14px" }}>
            <div className="count-hint" style={{ fontSize: 14, marginBottom: 6 }}><b style={{ color: "var(--ink)" }}>Discount</b><b style={{ color: "var(--green-800)" }}>{data.nonRefDiscount}% off</b></div>
            <input type="range" className="range" min={5} max={30} step={5} value={data.nonRefDiscount} aria-label="Non-refundable discount"
              onChange={(e) => update({ nonRefDiscount: +e.target.value })} />
          </div>
        )}
        <Row title="Weekly stay discount" hint={price && data.weeklyDiscount ? `7 nights for ${inr(weekly)} instead of ${inr(price * 7)}` : "Attract longer stays of 7+ nights"}>
          <select className="select" style={{ width: 130 }} aria-label="Weekly discount" value={data.weeklyDiscount} onChange={(e) => update({ weeklyDiscount: +e.target.value })}>
            {[0, 5, 10, 15, 20].map((d) => <option key={d} value={d}>{d ? `${d}% off` : "None"}</option>)}
          </select>
        </Row>
      </section>
    </Step>
  );
}
