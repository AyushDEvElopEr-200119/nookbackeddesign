"use client";
import OptionCard from "@/components/OptionCard";
import { P, Row, Step, Tip, Toggle } from "@/components/SetupKit";
import { useListing } from "@/components/ListingContext";
import { HotelArt, LockIcon, UserIcon } from "@/components/Icons";

const GSTIN = /^\d{2}[A-Z]{5}\d{4}[A-Z][A-Z\d]Z[A-Z\d]$/;

export default function LegalStep() {
  const { data, update } = useListing();
  const biz = data.entity === "business";
  const a = data.address;
  const addr = a ? [a.street, a.unit, a.city, a.postcode, a.country].filter(Boolean).join(", ") : "";
  const badTax = data.taxNumber !== "" && !GSTIN.test(data.taxNumber);
  const missing = !data.legalName.trim() || (biz && !data.businessName.trim()) || (!data.invoiceSameAddress && !data.invoiceAddress.trim());

  return (
    <Step
      progress={P.legal(0)} eyebrow="Legal information"
      title="Who owns or manages this property?"
      lead="We need this for invoices and to meet local regulations. Guests won't see these details."
      back="/list-property/pricing/availability" next="/list-property/legal/declaration"
      disabled={missing || badTax}
      aside={
        <Tip title="Why we ask" icon={<LockIcon size={20} />}>
          <p>Indian law requires us to verify property partners and issue GST-compliant invoices for our commission.</p>
          <p>Your details are encrypted and only used for billing and compliance.</p>
        </Tip>
      }
    >
      <div className="opts two" role="radiogroup">
        <OptionCard selected={!biz} onSelect={() => update({ entity: "individual" })} icon={<UserIcon size={30} style={{ color: "var(--green-800)" }} />} sub="You own or rent out the place yourself">
          I&apos;m an individual
        </OptionCard>
        <OptionCard selected={biz} onSelect={() => update({ entity: "business" })} icon={<HotelArt size={30} />} sub="A company, firm or property manager">
          I&apos;m a business
        </OptionCard>
      </div>

      <section className="panel">
        <div className="field">
          <label htmlFor="ln">{biz ? "Name of authorised representative" : "Full legal name"}</label>
          <input id="ln" className="input" autoComplete="name" placeholder="As it appears on your PAN or Aadhaar"
            value={data.legalName} onChange={(e) => update({ legalName: e.target.value })} />
        </div>
        {biz && (
          <div className="grid-2">
            <div className="field">
              <label htmlFor="bn">Registered business name</label>
              <input id="bn" className="input" autoComplete="organization" value={data.businessName} onChange={(e) => update({ businessName: e.target.value })} />
            </div>
            <div className="field">
              <label htmlFor="rn">Registration number <span className="hint">(optional)</span></label>
              <input id="rn" className="input" placeholder="CIN / LLPIN" value={data.regNumber} onChange={(e) => update({ regNumber: e.target.value.toUpperCase() })} />
            </div>
          </div>
        )}
        <div className="field" style={{ margin: 0 }}>
          <label htmlFor="gst">GSTIN <span className="hint">(optional)</span></label>
          <input id="gst" className={`input ${badTax ? "input-error" : ""}`} maxLength={15} placeholder="e.g. 29ABCDE1234F1Z5"
            value={data.taxNumber} onChange={(e) => update({ taxNumber: e.target.value.toUpperCase().replace(/\s/g, "") })} />
          {badTax ? <span className="error-text">A GSTIN has 15 characters, e.g. 29ABCDE1234F1Z5</span> : <span className="hint">Add it to receive GST invoices you can claim input credit on.</span>}
        </div>
      </section>

      <section className="panel">
        <Row title="Invoice address is the same as the property" hint={data.invoiceSameAddress ? addr || "Your property address" : undefined}>
          <Toggle label="Same invoice address" on={data.invoiceSameAddress} onChange={(v) => update({ invoiceSameAddress: v })} />
        </Row>
        {!data.invoiceSameAddress && (
          <div className="field" style={{ margin: "14px 0 0" }}>
            <label htmlFor="ia">Invoice address</label>
            <textarea id="ia" className="input" style={{ minHeight: 90 }} autoComplete="street-address"
              value={data.invoiceAddress} onChange={(e) => update({ invoiceAddress: e.target.value })} />
          </div>
        )}
      </section>
    </Step>
  );
}
