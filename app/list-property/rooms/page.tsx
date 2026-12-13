"use client";
import { Counter, P, Row, Seg, Step, Tip, Toggle } from "@/components/SetupKit";
import { bedCount, emptyBedroom, useListing, type BedType } from "@/components/ListingContext";
import { CloseIcon } from "@/components/Icons";

const BEDS: [BedType, string, string][] = [
  ["single", "Single bed", "90 – 130 cm wide"],
  ["double", "Double bed", "131 – 150 cm wide"],
  ["king", "King-size bed", "151 – 180 cm wide"],
  ["sofa", "Sofa bed", "Variable size"],
];

const BedIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden>
    <path d="M3 18V7M3 14h18v4M21 14v-2a3 3 0 0 0-3-3h-7v5M6.5 11.5a1.5 1.5 0 1 0 0-.01" />
  </svg>
);

export default function RoomsStep() {
  const { data, update } = useListing();
  const rooms = data.bedrooms;
  const totalBeds = rooms.reduce((n, r) => n + bedCount(r), 0) + data.livingRoomSofa;
  const sleeps = rooms.reduce((n, r) => n + r.single + r.sofa + 2 * (r.double + r.king), 0) + data.livingRoomSofa;
  const invalid = rooms.some((r) => bedCount(r) === 0) || data.guests < 1;

  const setBed = (i: number, t: BedType, v: number) =>
    update({ bedrooms: rooms.map((r, j) => (j === i ? { ...r, [t]: v } : r)) });

  return (
    <Step
      progress={P.setup(1)} eyebrow="Property setup"
      title="Tell us about your rooms and guests"
      lead="Bedrooms, beds and bathrooms — this is what guests filter by most."
      back="/list-property/languages" next="/list-property/name" disabled={invalid}
      note={invalid ? "Each bedroom needs at least one bed" : `${totalBeds} bed${totalBeds === 1 ? "" : "s"} · sleeps up to ${sleeps}`}
      aside={
        <Tip title="Be accurate with sleeping spaces">
          <p>Guests rely on bed details to decide if your place works for their group. Listings with complete bed info get fewer cancellations.</p>
          <p><b>Tip:</b> count a sofa bed only if it&apos;s comfortable for an adult to sleep on.</p>
        </Tip>
      }
    >
      <section className="panel">
        <div className="panel-head">
          <div className="grow"><h3>Bedrooms</h3><p>Which beds are in each bedroom?</p></div>
          <button type="button" className="btn btn-soft btn-sm" onClick={() => update({ bedrooms: [...rooms, emptyBedroom()] })}>+ Add bedroom</button>
        </div>
        {rooms.map((r, i) => (
          <div key={i} className="room">
            <div className="room-head">
              <b>Bedroom {i + 1}</b>
              <span className={`pill ${bedCount(r) ? "green" : ""}`}>{bedCount(r)} bed{bedCount(r) === 1 ? "" : "s"}</span>
              {rooms.length > 1 && (
                <button type="button" className="link-btn" aria-label={`Remove bedroom ${i + 1}`} onClick={() => update({ bedrooms: rooms.filter((_, j) => j !== i) })}>
                  <CloseIcon size={16} />
                </button>
              )}
            </div>
            {BEDS.map(([t, name, size]) => (
              <Row key={t} title={<span style={{ display: "flex", alignItems: "center", gap: 10 }}><span className="bed-ic"><BedIcon /></span><span>{name}<small>{size}</small></span></span>}>
                <Counter label={`${name}s in bedroom ${i + 1}`} value={r[t]} max={6} onChange={(v) => setBed(i, t, v)} />
              </Row>
            ))}
          </div>
        ))}
        <div className="room" style={{ background: "var(--paper)" }}>
          <Row title="Living room" hint="Sofa beds in the living room">
            <Counter label="Living room sofa beds" value={data.livingRoomSofa} max={4} onChange={(v) => update({ livingRoomSofa: v })} />
          </Row>
        </div>
      </section>

      <section className="panel">
        <Row title="How many guests can stay?" hint={sleeps && data.guests > sleeps ? `Your beds sleep ${sleeps} — consider lowering this` : "Including adults and children"}>
          <Counter label="Guests" value={data.guests} min={1} max={30} onChange={(v) => update({ guests: v })} />
        </Row>
        <Row title="How many bathrooms are there?">
          <Counter label="Bathrooms" value={data.bathrooms} min={1} max={20} onChange={(v) => update({ bathrooms: v })} />
        </Row>
        <Row title="Do you allow children?">
          <Toggle label="Children allowed" on={data.childrenAllowed} onChange={(v) => update({ childrenAllowed: v })} />
        </Row>
        <Row title="Do you offer cots?" hint="Cots sleep infants 0 – 36 months">
          <Toggle label="Cots offered" on={data.cots} onChange={(v) => update({ cots: v })} />
        </Row>
      </section>

      <section className="panel">
        <h3>How big is this apartment?</h3>
        <p className="hint" style={{ marginBottom: 12 }}>Optional — the total floor area guests can use.</p>
        <div style={{ display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap" }}>
          <input className="input" style={{ maxWidth: 180 }} inputMode="numeric" placeholder="e.g. 850" aria-label="Apartment size"
            value={data.size} onChange={(e) => update({ size: e.target.value.replace(/[^\d]/g, "") })} />
          <Seg label="Unit" value={data.sizeUnit} onChange={(v) => update({ sizeUnit: v })} options={[["sq ft", "sq ft"], ["m²", "m²"]]} />
        </div>
      </section>
    </Step>
  );
}
