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
};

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
};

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
