import GuestInvitation from "@/components/templates/GuestInvitation";
import { guestNameFromSlug } from "@/lib/guest";
import type { Metadata } from "next";

// Personalised invitation links should not be indexed by search engines.
export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

interface PageProps {
  params: Promise<{ guest: string }>;
}

export default async function GuestPage({ params }: PageProps) {
  const { guest } = await params;
  return <GuestInvitation guestData={{ name: guestNameFromSlug(guest) }} />;
}
