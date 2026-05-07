import type { Metadata } from "next";
import { XaeServicePage } from "@/components/xae-detailing/service-page";
import { getXaeService } from "@/lib/xae-services";

const service = getXaeService("aircraft");

export const metadata: Metadata = {
  title: "Aircraft Detailing — XAE Detailing",
  description: "Professional aircraft detailing for exterior washing, brightwork care, cabin cleaning, polishing, and protection.",
};

export default function AircraftPage() {
  return <XaeServicePage service={service!} />;
}
