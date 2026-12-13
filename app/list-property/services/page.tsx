"use client";
import OptionCard from "@/components/OptionCard";
import { Chips, Money, P, Row, Seg, Step, Toggle } from "@/components/SetupKit";
import { useListing } from "@/components/ListingContext";

const BREAKFAST = ["Continental", "Indian", "Vegetarian", "Vegan", "Buffet", "Room service"];
const Emoji = ({ c }: { c: string }) => <span style={{ fontSize: 28 }} aria-hidden>{c}</span>;

export default function ServicesStep() {
  const { data, update } = useListing();
  const bfPriceMissing = data.breakfast === "extra" && !data.breakfastPrice;
  const pkPriceMissing = data.parking === "paid" && !data.parkingPrice;

  return (
    <Step
      progress={P.setup(4)} eyebrow="Property setup"
      title="Breakfast and parking"
      lead="These details help guests plan their stay — and can earn you extra."
      back="/list-property/amenities" next="/list-property/rules"
      disabled={bfPriceMissing || pkPriceMissing}
      note={bfPriceMissing || pkPriceMissing ? "Add a price to continue" : undefined}
    >
      <section className="panel">
        <div className="panel-head"><div className="ic"><Emoji c="🥐" /></div><div className="grow"><h3>Do you serve guests breakfast?</h3></div></div>
        <div className="opts">
          <OptionCard selected={data.breakfast === "no"} onSelect={() => update({ breakfast: "no" })} icon={<Emoji c="🚫" />}>No breakfast</OptionCard>
          <OptionCard selected={data.breakfast === "included"} onSelect={() => update({ breakfast: "included" })} icon={<Emoji c="🍳" />} sub="Breakfast is included in the price">Yes, it&apos;s included</OptionCard>
          <OptionCard selected={data.breakfast === "extra"} onSelect={() => update({ breakfast: "extra" })} icon={<Emoji c="🧾" />} sub="Guests can add it for a fee">Yes, at an extra cost</OptionCard>
        </div>
        {data.breakfast !== "no" && (
          <div style={{ marginTop: 18, display: "grid", gap: 16 }}>
            {data.breakfast === "extra" && (
              <div className="field" style={{ margin: 0, maxWidth: 260 }}>
                <label htmlFor="bfp">Price per person, per day</label>
                <Money id="bfp" value={data.breakfastPrice} onChange={(v) => update({ breakfastPrice: v })} />
              </div>
            )}
            <div>
              <p className="label" style={{ marginBottom: 10 }}>What type of breakfast?</p>
              <Chips all={BREAKFAST} selected={data.breakfastTypes} onChange={(v) => update({ breakfastTypes: v })} />
            </div>
          </div>
        )}
      </section>

      <section className="panel">
        <div className="panel-head"><div className="ic"><Emoji c="🚗" /></div><div className="grow"><h3>Is parking available to guests?</h3></div></div>
        <div className="opts">
          <OptionCard selected={data.parking === "no"} onSelect={() => update({ parking: "no" })} icon={<Emoji c="🚫" />}>No parking</OptionCard>
          <OptionCard selected={data.parking === "free"} onSelect={() => update({ parking: "free" })} icon={<Emoji c="🅿️" />}>Yes, free</OptionCard>
          <OptionCard selected={data.parking === "paid"} onSelect={() => update({ parking: "paid" })} icon={<Emoji c="💳" />}>Yes, paid</OptionCard>
        </div>
        {data.parking !== "no" && (
          <div style={{ marginTop: 18 }}>
            {data.parking === "paid" && (
              <div className="field" style={{ maxWidth: 260 }}>
                <label htmlFor="pkp">Price per day</label>
                <Money id="pkp" value={data.parkingPrice} onChange={(v) => update({ parkingPrice: v })} />
              </div>
            )}
            <Row title="Where is it?">
              <Seg label="Parking location" value={data.parkingSpot} onChange={(v) => update({ parkingSpot: v })} options={[["onsite", "On site"], ["offsite", "Nearby"]]} />
            </Row>
            <Row title="Do guests need to reserve a spot?">
              <Toggle label="Reservation needed" on={data.parkingReserve} onChange={(v) => update({ parkingReserve: v })} />
            </Row>
          </div>
        )}
      </section>
    </Step>
  );
}
