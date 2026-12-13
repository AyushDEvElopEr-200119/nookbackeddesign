"use client";
import Checkbox from "@/components/Checkbox";
import { P, Step } from "@/components/SetupKit";
import { useListing } from "@/components/ListingContext";
import { LockIcon } from "@/components/Icons";
import { BRAND } from "@/lib/brand";

export default function DeclarationStep() {
  const { data, update } = useListing();
  const ready = data.certify && data.acceptTerms;
  return (
    <Step
      progress={P.legal(1)} eyebrow="Legal information"
      title="A few final declarations"
      lead="Please confirm the following before you review your listing."
      back="/list-property/legal" next="/list-property/review"
      label="Review listing" disabled={!ready}
      note={ready ? undefined : "Tick the required boxes to continue"}
    >
      <section className="panel">
        <h3>Licences and permits</h3>
        <p className="hint">Some cities and housing societies require a registration or NOC to host short stays.</p>
        <div className="declare">
          <Checkbox checked={data.licensed} onChange={(v) => update({ licensed: v })}
            label={<>I have the licences, permits or NOC needed to rent out this property (if required in my area)</>} />
        </div>
      </section>

      <section className="panel">
        <h3>Required</h3>
        <p className="hint">You must agree to both to list your property.</p>
        <div className="declare">
          <Checkbox checked={data.certify} onChange={(v) => update({ certify: v })}
            label={<>I certify that this is a legitimate accommodation business with all necessary licences and permits, which can be shown upon first request. {BRAND} reserves the right to verify any information I provide.</>} />
          <Checkbox checked={data.acceptTerms} onChange={(v) => update({ acceptTerms: v })}
            label={<>I have read, accepted and agreed to the <a href="#" onClick={(e) => e.stopPropagation()}>General Delivery Terms</a> and the <a href="#" onClick={(e) => e.stopPropagation()}>Privacy notice</a>.</>} />
        </div>
      </section>

      <p className="secure"><LockIcon size={18} /> Your information is encrypted and stored securely.</p>
    </Step>
  );
}
