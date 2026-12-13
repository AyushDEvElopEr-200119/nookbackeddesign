"use client";
import { createContext, useContext, useState } from "react";

export type Address = {
  street: string;
  unit: string;
  country: string;
  city: string;
  postcode: string;
  lat: number;
  lon: number;
};

export type Photo = { id: string; url: string; name: string };

export type BedType = "single" | "double" | "king" | "sofa";
export type Bedroom = Record<BedType, number>;
export type YesNoReq = "yes" | "no" | "request";

export type Listing = {
  propertyType: "apartment" | "home" | "hotel" | "alternative";
  count: "one" | "multiple";
  sameAddress: boolean;
  numProperties: number;
  otherSites: string[];
  listingUrl: string;
  address: Address | null;
  channelManager: "yes" | "no";
  photos: Photo[];
  languages: string[];

  /* Property setup */
  bedrooms: Bedroom[];
  livingRoomSofa: number;
  bathrooms: number;
  guests: number;
  size: string;
  sizeUnit: "sq ft" | "m²";
  childrenAllowed: boolean;
  cots: boolean;
  name: string;
  description: string;
  highlights: string[];
  amenities: string[];
  breakfast: "no" | "included" | "extra";
  breakfastPrice: string;
  breakfastTypes: string[];
  parking: "no" | "free" | "paid";
  parkingPrice: string;
  parkingSpot: "onsite" | "offsite";
  parkingReserve: boolean;
  smoking: YesNoReq;
  parties: YesNoReq;
  pets: YesNoReq;
  checkInFrom: string;
  checkInUntil: string;
  checkOutFrom: string;
  checkOutUntil: string;
  quietHours: boolean;
  hostName: string;
  aboutHost: string;
  neighbourhood: string;
  showHostProfile: boolean;

  /* Pricing and calendar */
  bookingMode: "instant" | "request";
  price: string;
  nonRefundable: boolean;
  nonRefDiscount: number;
  weeklyDiscount: number;
  cancellation: "1" | "5" | "14" | "30";
  accidentalProtection: boolean;
  openFrom: string;
  bookAhead: "90" | "180" | "365" | "500";
  minStay: number;
  calendarSync: boolean;
  icalUrl: string;

  /* Legal information */
  entity: "individual" | "business";
  legalName: string;
  businessName: string;
  regNumber: string;
  taxNumber: string;
  invoiceSameAddress: boolean;
  invoiceAddress: string;
  licensed: boolean;
  certify: boolean;
  acceptTerms: boolean;

  /* Review */
  openNow: boolean;
};

const emptyBedroom = (): Bedroom => ({ single: 0, double: 1, king: 0, sofa: 0 });

const initial: Listing = {
  propertyType: "apartment",
  count: "one",
  sameAddress: true,
  numProperties: 2,
  otherSites: [],
  listingUrl: "",
  address: null,
  channelManager: "no",
  photos: [],
  languages: [],

  bedrooms: [emptyBedroom()],
  livingRoomSofa: 0,
  bathrooms: 1,
  guests: 2,
  size: "",
  sizeUnit: "sq ft",
  childrenAllowed: true,
  cots: false,
  name: "",
  description: "",
  highlights: [],
  amenities: ["Wi-Fi", "Air conditioning"],
  breakfast: "no",
  breakfastPrice: "",
  breakfastTypes: [],
  parking: "no",
  parkingPrice: "",
  parkingSpot: "onsite",
  parkingReserve: false,
  smoking: "no",
  parties: "no",
  pets: "request",
  checkInFrom: "14:00",
  checkInUntil: "22:00",
  checkOutFrom: "08:00",
  checkOutUntil: "11:00",
  quietHours: true,
  hostName: "",
  aboutHost: "",
  neighbourhood: "",
  showHostProfile: true,

  bookingMode: "instant",
  price: "",
  nonRefundable: true,
  nonRefDiscount: 10,
  weeklyDiscount: 0,
  cancellation: "5",
  accidentalProtection: true,
  openFrom: "",
  bookAhead: "365",
  minStay: 1,
  calendarSync: false,
  icalUrl: "",

  entity: "individual",
  legalName: "",
  businessName: "",
  regNumber: "",
  taxNumber: "",
  invoiceSameAddress: true,
  invoiceAddress: "",
  licensed: false,
  certify: false,
  acceptTerms: false,

  openNow: true,
};

export { emptyBedroom };

type Ctx = { data: Listing; update: (patch: Partial<Listing>) => void };
const ListingCtx = createContext<Ctx | null>(null);

export function ListingProvider({ children }: { children: React.ReactNode }) {
  const [data, setData] = useState<Listing>(initial);
  const update = (patch: Partial<Listing>) => setData((d) => ({ ...d, ...patch }));
  return <ListingCtx.Provider value={{ data, update }}>{children}</ListingCtx.Provider>;
}

export function useListing() {
  const ctx = useContext(ListingCtx);
  if (!ctx) throw new Error("useListing must be used inside ListingProvider");
  return ctx;
}

/* ---- Shared helpers for summaries ---- */
export const COMMISSION = 0.15;
export const inr = (n: number) => `₹${Math.round(n).toLocaleString("en-IN")}`;
export const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
export const bedCount = (b: Bedroom) => b.single + b.double + b.king + b.sofa;
export const ynr = (v: YesNoReq) => (v === "yes" ? "Allowed" : v === "no" ? "Not allowed" : "On request");
