export type XaeServiceSlug = "boats" | "aircraft" | "vehicles";

export type XaeService = {
  slug: XaeServiceSlug;
  eyebrow: string;
  title: string;
  shortTitle: string;
  heroCopy: string;
  image: string;
  imageAlt: string;
  overview: string;
  services: string[];
  process: string[];
  care: { label: string; value: string }[];
};

export const xaeServices: XaeService[] = [
  {
    slug: "boats",
    eyebrow: "Marine Detailing",
    title: "Boat detailing that keeps your vessel launch-ready.",
    shortTitle: "Boats",
    heroCopy:
      "Dockside, marina, trailer, and storage service for interiors, exterior washes, oxidation removal, brightwork, and protective finishing.",
    image: "/images/xae-boat-detailing.png",
    imageAlt: "Professional XAE Detailing boat service at a marina",
    overview:
      "Marine detailing is about controlling moisture, sun exposure, mildew, oxidation, and the buildup that hides in textured surfaces. XAE Detailing cleans, corrects, and protects the areas that make a boat feel cared for every time you step aboard.",
    services: [
      "Interior vinyl, upholstery, storage, and compartment cleaning",
      "Exterior wash, water spot removal, and surface decontamination",
      "Gel coat polishing, oxidation correction, waxing, and ceramic coating",
      "Pontoon aluminum brightening, carpet extraction, and seasonal prep",
      "Photo documentation and maintenance recommendations after service",
    ],
    process: [
      "Confirm vessel type, length, condition, access, and service goals.",
      "Pre-rinse, clean, extract, polish, or protect based on the agreed scope.",
      "Dry high-risk moisture areas before we leave.",
      "Send a service summary with photos and next-care notes.",
    ],
    care: [
      { label: "Surfaces", value: "Gel coat, vinyl, upholstery, carpet, glass, metal, compartments, and textured marine flooring." },
      { label: "Access", value: "Dock, lift, trailer, marina, or storage yard with permission and clear instructions." },
      { label: "Best for", value: "Seasonal resets, recurring upkeep, pre-sale cleanup, and protection before heavy use." },
    ],
  },
  {
    slug: "aircraft",
    eyebrow: "Aircraft Detailing",
    title: "Aircraft detailing with hangar-level care.",
    shortTitle: "Aircraft",
    heroCopy:
      "Professional exterior and interior aircraft detailing for private owners, flight schools, and operators who need clean presentation without careless handling.",
    image: "/images/xae-aircraft-detailing.png",
    imageAlt: "Professional XAE Detailing aircraft service inside a hangar",
    overview:
      "Aircraft detailing requires patience, access awareness, and respect for sensitive materials. XAE Detailing focuses on careful cleaning, controlled product use, and a polished result that supports both pride of ownership and professional presentation.",
    services: [
      "Exterior wash, bug removal, degreasing, and brightwork care",
      "Paint-safe polishing, sealant, wax, and ceramic protection options",
      "Interior vacuuming, leather and vinyl care, plastics, glass, and cockpit touchpoints",
      "Hangar, ramp, and private aircraft access coordination",
      "Pre-flight presentation cleaning and recurring maintenance plans",
    ],
    process: [
      "Review aircraft type, location, access rules, and sensitive areas.",
      "Stage products and tools for controlled cleaning around panels and touchpoints.",
      "Detail exterior, glass, brightwork, interior cabin, and cockpit surfaces by scope.",
      "Walk the aircraft, document completion, and recommend protection cadence.",
    ],
    care: [
      { label: "Surfaces", value: "Painted exterior, leading edges, glass, leather, vinyl, plastics, carpet, brightwork, and cabin touchpoints." },
      { label: "Access", value: "Hangar, ramp, or private facility with owner/operator approval." },
      { label: "Best for", value: "Private aircraft, charter presentation, flight school fleets, and pre-sale cleanup." },
    ],
  },
  {
    slug: "vehicles",
    eyebrow: "Automotive Detailing",
    title: "Vehicle detailing for daily drivers, collections, and show-level finishes.",
    shortTitle: "Vehicles",
    heroCopy:
      "Interior deep cleaning, exterior paint care, correction, protection, and maintenance detailing for cars, trucks, SUVs, and specialty vehicles.",
    image: "/images/xae-vehicle-detailing.png",
    imageAlt: "Professional XAE Detailing vehicle paint care in a studio",
    overview:
      "Automotive detailing restores the feel of the cabin and the finish of the paint, then protects both from daily wear. XAE Detailing can handle practical daily-driver resets, enthusiast-level polishing, and ongoing maintenance washes.",
    services: [
      "Interior vacuuming, steam cleaning, extraction, leather, vinyl, trim, and glass",
      "Exterior hand wash, decontamination, clay treatment, wheels, tires, and jambs",
      "Paint enhancement, multi-step correction, wax, sealant, and ceramic coating",
      "Odor treatment, pet hair removal, engine bay cleaning, and pre-sale details",
      "Maintenance wash plans for vehicles that need to stay consistently sharp",
    ],
    process: [
      "Inspect vehicle condition, finish goals, interior needs, and protection level.",
      "Clean from the dirtiest areas first, then refine paint, glass, trim, and cabin touchpoints.",
      "Apply protection matched to use: wax, sealant, or ceramic coating.",
      "Deliver final photos and practical aftercare guidance.",
    ],
    care: [
      { label: "Surfaces", value: "Paint, wheels, tires, glass, leather, vinyl, plastics, carpet, fabric, trim, and engine bay areas." },
      { label: "Access", value: "Driveway, garage, workplace, fleet location, or coordinated drop-off." },
      { label: "Best for", value: "Daily drivers, luxury vehicles, trucks, family cars, collections, and pre-sale preparation." },
    ],
  },
];

export function getXaeService(slug: string): XaeService | undefined {
  return xaeServices.find((service) => service.slug === slug);
}
