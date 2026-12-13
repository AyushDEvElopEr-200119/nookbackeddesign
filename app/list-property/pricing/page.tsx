"use client";
import OptionCard from "@/components/OptionCard";
import { P, Step, Tip } from "@/components/SetupKit";
import { useListing } from "@/components/ListingContext";
import { CalendarIcon, MailIcon } from "@/components/Icons";

export default function BookingModeStep() {
  const { data, update } = useListing();
  return (
    <Step
      progress={P.pricing(0)} eyebrow="Pricing and calendar"
      title="How can guests book your place?"
      lead="Choose whether bookings are confirmed instantly or need your approval."
      back="/list-property/host" next="/list-property/pricing/price"
      aside={
        <Tip title="Why instant booking?">
          <p>Places that accept instant bookings typically get <b>more bookings</b> and rank higher in search, because guests can plan without waiting.</p>
          <p>You stay in control with house rules and guest requirements.</p>
        </Tip>
      }
    >
      <div className="opts" role="radiogroup">
        <OptionCard
          selected={data.bookingMode === "instant"} onSelect={() => update({ bookingMode: "instant" })}
          icon={<CalendarIcon size={30} style={{ color: "var(--green-800)" }} />}
          sub="Guests who meet your requirements can book right away. Recommended."
        >
          All guests can book instantly <span className="pill green" style={{ marginLeft: 6 }}>Recommended</span>
        </OptionCard>
        <OptionCard
          selected={data.bookingMode === "request"} onSelect={() => update({ bookingMode: "request" })}
          icon={<MailIcon size={30} style={{ color: "var(--amber-600)" }} />}
          sub="You have 24 hours to accept or decline each request."
        >
          Guests must request to book
        </OptionCard>
      </div>
    </Step>
  );
}
