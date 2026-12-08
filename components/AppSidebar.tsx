"use client";
import Link from "next/link";
import { useState } from "react";
import { BRAND } from "@/lib/brand";
import Logo from "./Logo";
import {
  CalendarIcon, ChevronDown, EyeIcon, FinanceIcon, HomeIcon, ListIcon, MailIcon, PencilIcon, UpDownIcon,
} from "./Icons";

type NavItem = { label: string; icon: React.ReactNode; href?: string; menu?: string[]; badge?: number; isNew?: boolean };

const NAV: NavItem[] = [
  { label: "Home", icon: <HomeIcon size={22} />, href: "/dashboard" },
  { label: "Calendar & pricing", icon: <CalendarIcon size={22} />, menu: ["Calendar", "Open/close rooms", "Copy yearly calendar", "Rate plans", "Value adds", "Availability planner", "Pricing per guest", "Mobile rates"] },
  { label: "Reservations", icon: <ListIcon size={22} />, href: "#" },
  { label: "Property", icon: <PencilIcon size={22} />, badge: 5, menu: ["Quality rating", "Property page score", "General info & property status", "VAT/tax/charges", "Photos", "Property policies", "Reservation policies", "Facilities & services", "Room details", "Room amenities", "Your profile", "View your descriptions"] },
  { label: "Inbox", icon: <MailIcon size={22} />, menu: ["Reservation messages", "Partner Hub messages", "Guest Q&A"] },
  { label: "Finance", icon: <FinanceIcon size={22} />, isNew: true, menu: ["Invoices", "Reservations statement", "Financial overview", "Finance settings"] },
];

export default function AppSidebar({ property }: { property: { name: string; id: string; photo: string } }) {
  const [open, setOpen] = useState<string | null>(null);

  return (
    <aside className="side">
      <Link href="/dashboard" className="brand" aria-label={`${BRAND} home`}><Logo tone="light" height={62} /></Link>

      <div className="prop-switch">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={property.photo} alt="" />
        <div className="meta">
          <b>{property.name}</b>
          <small>ID {property.id}</small>
        </div>
        <button aria-label="View property page"><EyeIcon size={16} /></button>
        <button aria-label="Switch property"><UpDownIcon size={16} /></button>
      </div>

      <p className="side-label">Manage</p>
      <nav className="side-nav">
        {NAV.map((item) => {
          const inner = (
            <>
              {item.icon}
              <span className="grow">{item.label}</span>
              {item.isNew && <span className="side-new">New</span>}
              {item.badge ? <span className="side-count">{item.badge}</span> : null}
              {item.menu && <ChevronDown className="chev" />}
            </>
          );
          return (
            <div key={item.label}>
              {item.menu ? (
                <button className="side-item" aria-expanded={open === item.label} onClick={() => setOpen(open === item.label ? null : item.label)}>
                  {inner}
                </button>
              ) : (
                <Link href={item.href ?? "#"} className={`side-item ${item.label === "Home" ? "active" : ""}`}>{inner}</Link>
              )}
              {item.menu && open === item.label && (
                <div className="side-sub">
                  {item.menu.map((m) => <a key={m} href="#">{m}</a>)}
                </div>
              )}
            </div>
          );
        })}
      </nav>

      <div className="side-foot">
        <Link href="/list-property" className="btn btn-amber btn-sm">+ Add new property</Link>
        <a href="#" className="btn btn-light btn-sm">Share your feedback</a>
        <nav>
          <a href="#">About Us</a>
          <a href="#">Privacy and Cookie Statements</a>
          <a href="#">FAQs</a>
        </nav>
      </div>
    </aside>
  );
}
