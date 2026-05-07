import type { Metadata } from "next";
import { XaeServicePage } from "@/components/xae-detailing/service-page";
import { getXaeService } from "@/lib/xae-services";

const service = getXaeService("vehicles");

export const metadata: Metadata = {
  title: "Vehicle Detailing — XAE Detailing",
  description: "Professional car, truck, SUV, and specialty vehicle detailing for interiors, exteriors, correction, and protection.",
};

export default function VehiclesPage() {
  return <XaeServicePage service={service!} />;
}
