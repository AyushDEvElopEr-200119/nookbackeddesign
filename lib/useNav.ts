"use client";
import { useRouter } from "next/navigation";
import { useTransition } from "react";

/** router.push wrapped in a transition so buttons can show a spinner instantly. */
export function useNav() {
  const router = useRouter();
  const [pending, start] = useTransition();
  const go = (href: string) => start(() => router.push(href));
  return { pending, go };
}
