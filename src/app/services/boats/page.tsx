import type { Metadata } from "next";
import { XaeServicePage } from "@/components/xae-detailing/service-page";
import { getXaeService } from "@/lib/xae-services";

const service = getXaeService("boats");

export const metadata: Metadata = {
  title: "Boat Detailing — XAE Detailing",
  description: "Professional boat detailing for interiors, exteriors, gel coat correction, protection, and seasonal marine upkeep.",
};

export default function BoatsPage() {
  return <XaeServicePage service={service!} />;
}
