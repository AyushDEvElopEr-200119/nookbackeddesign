import Link from "next/link";
import AppSidebar from "@/components/AppSidebar";
import { CalendarIcon, PinIcon, SearchIcon, UKFlag, UserIcon } from "@/components/Icons";

const property = {
  name: "ayuadi",
  id: "17823330",
  address: "Bangalore, 560103 Bengaluru, India",
  photo: "/property.jpg",
};

// Decorative mini calendar (December)
const DAYS = ["M", "T", "W", "T", "F", "S", "S"];
const BOOKED = new Set([9, 10, 11, 18, 19, 26]);

export default function Dashboard() {
  return (
    <div className="app">
      <AppSidebar property={property} />

      <div className="main">
        <header className="topbar">
          <div className="hello">
            <h1>Welcome back</h1>
            <p>Here&apos;s what needs your attention today.</p>
          </div>
          <div className="search">
            <SearchIcon size={18} />
            <input placeholder="Search" aria-label="Search" />
          </div>
          <button className="icon-round" aria-label="Language"><UKFlag size={24} /></button>
          <Link href="/sign-in" className="icon-round" aria-label="Account"><UserIcon size={22} /><span className="ping" /></Link>
        </header>

        <main className="content">
          <article className="card hero">
            <div className="hero-img">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={property.photo} alt={`${property.name} main photo`} />
            </div>
            <div className="hero-body">
              <div className="hero-meta">
                <span className="pill pill-amber"><span className="dot-status" /> Not open yet</span>
                <span className="muted" style={{ fontSize: 13, fontWeight: 700 }}>ID {property.id}</span>
              </div>
              <h2>{property.name}</h2>
              <div className="addr"><PinIcon />{property.address}</div>
              <div className="row">
                <a href="#" className="btn btn-primary btn-sm">Confirm location</a>
                <a href="#" className="btn btn-ghost btn-sm">View property page</a>
              </div>
            </div>
          </article>

          <div className="grid-dash">
            <section className="card task" role="alert">
              <div className="task-head">
                <span className="ic"><PinIcon size={22} /></span>
                <div>
                  <span className="pill pill-amber">Required to open</span>
                  <h3>Confirm property location</h3>
                  <p>
                    To open your property on our site, please confirm the location of your property.{" "}
                    <a href="#">Learn more about location verification</a>
                  </p>
                </div>
              </div>
              <div className="task-steps">
                <div className="task-step">
                  <span className="pill pill-green tag">Option 1</span>
                  <b>Video upload</b>
                  <p>Self-verify your property&apos;s location by uploading a short video.</p>
                  <a href="#" className="btn btn-primary btn-sm">Confirm location</a>
                </div>
                <div className="task-step">
                  <span className="pill pill-amber tag">Faster</span>
                  <b>Synchronize your calendar</b>
                  <p>For faster verification process, sync your calendar across multiple channels.</p>
                  <a href="#" className="btn btn-ghost btn-sm">Synchronize calendar</a>
                </div>
              </div>
            </section>

            <aside className="card cal">
              <span className="pill" style={{ background: "rgba(255,255,255,.1)", color: "#f7f3ea" }}><CalendarIcon size={14} /> Calendar</span>
              <h3>Update your calendar</h3>
              <p>Bookings you receive are instant. Avoid overbookings by updating your calendar.</p>
              <div className="mini-cal" aria-hidden>
                {DAYS.map((d, i) => <span key={i} className="h">{d}</span>)}
                {Array.from({ length: 28 }, (_, i) => i + 1).map((d) => (
                  <span key={d} className={BOOKED.has(d) ? "b" : ""}>{d}</span>
                ))}
              </div>
              <a href="#" className="btn btn-amber btn-block">Update calendar</a>
            </aside>
          </div>
        </main>
      </div>
    </div>
  );
}
