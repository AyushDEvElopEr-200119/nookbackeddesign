"use client";
import OptionCard from "@/components/OptionCard";
import { P, Row, Step, Toggle } from "@/components/SetupKit";
import { useListing, type Listing } from "@/components/ListingContext";

const POLICIES: [Listing["cancellation"], string, string][] = [
  ["1", "Flexible", "Free cancellation until 1 day before arrival"],
  ["5", "Moderate", "Free cancellation until 5 days before arrival"],
  ["14", "Firm", "Free cancellation until 14 days before arrival"],
  ["30", "Strict", "Free cancellation until 30 days before arrival"],
];

export default function CancellationStep() {
  const { data, update } = useListing();
  const days = +data.cancellation;
  const free = Math.max(12, 100 - (days / 30) * 70);

  return (
    <Step
      progress={P.pricing(2)} eyebrow="Pricing and calendar"
      title="Choose a cancellation policy"
      lead="Guests who can cancel for free book more often — and earlier."
      back="/list-property/pricing/price" next="/list-property/pricing/availability"
    >
      <div className="opts two" role="radiogroup">
        {POLICIES.map(([v, name, sub]) => (
          <OptionCard key={v} selected={data.cancellation === v} onSelect={() => update({ cancellation: v })}
            icon={<b style={{ fontSize: 20, color: "var(--green-800)" }}>{v}d</b>} sub={sub}>
            {name} {v === "5" && <span className="pill green" style={{ marginLeft: 4 }}>Popular</span>}
          </OptionCard>
        ))}
      </div>

      <section className="panel">
        <h3>How it works for guests</h3>
        <div className="policy-line" style={{ ["--free" as string]: `${free}%` }}><span /><span /></div>
        <div className="policy-legend">
          <span><i style={{ background: "var(--green-600)" }} />Free cancellation</span>
          <span>{days} day{days === 1 ? "" : "s"} before arrival</span>
          <span><i style={{ background: "var(--amber)" }} />Guest pays first night</span>
        </div>
        {data.nonRefundable && (
          <p className="hint" style={{ marginTop: 14 }}>Your non-refundable rate is offered alongside this policy.</p>
        )}
      </section>

      <section className="panel">
        <Row title="Protection against accidental bookings" hint="Guests get 24 hours to cancel a booking made by mistake. We don't charge you commission on these.">
          <Toggle label="Accidental booking protection" on={data.accidentalProtection} onChange={(v) => update({ accidentalProtection: v })} />
        </Row>
      </section>
    </Step>
  );
}
