"use client";
import Link from "next/link";
import WizardShell from "@/components/WizardShell";
import { useListing } from "@/components/ListingContext";

export default function ReviewStep() {
  const { data } = useListing();
  const a = data.address;
  const rows: [string, string, string][] = [
    ["Property type", data.propertyType[0].toUpperCase() + data.propertyType.slice(1), "/list-property"],
    ["How many", data.count === "one" ? "One" : `${data.numProperties} (${data.sameAddress ? "same address" : "different addresses"})`, "/list-property/count"],
    ["Listed elsewhere", data.otherSites.filter((s) => s !== "none").join(", ") || "Not listed", "/list-property/channels"],
    ["Address", a ? [a.street, a.unit, a.city, a.postcode, a.country].filter(Boolean).join(", ") : "—", "/list-property/location"],
    ["Channel manager", data.channelManager === "yes" ? "Yes" : "No", "/list-property/channel-manager"],
    ["Photos", `${data.photos.length} uploaded`, "/list-property/photos"],
    ["Languages", data.languages.join(", ") || "—", "/list-property/languages"],
  ];
  return (
    <WizardShell progress={{ current: 2, subSteps: 7, subIndex: 1 }}>
      <main className="wz-body">
        <div className="wz-inner">
          <p className="eyebrow">Checkpoint</p>
          <h1 className="wz-title">Your progress so far</h1>
          <p className="wz-lead">The next steps (pricing, legal information) aren&apos;t built yet. This is a frontend-only demo, so nothing is saved.</p>
          <dl className="panel review-list" style={{ margin: 0 }}>
            {rows.map(([k, v, href]) => (
              <div key={k} className="review-row">
                <dt>{k}</dt><dd>{v}</dd><Link href={href}>Edit</Link>
              </div>
            ))}
          </dl>
          <div className="spacer-lg" />
        </div>
        <div className="wz-actions">
          <Link href="/list-property/languages" className="btn btn-ghost">Back</Link>
          <Link href="/dashboard" className="btn btn-primary push">Go to dashboard</Link>
        </div>
      </main>
    </WizardShell>
  );
}
