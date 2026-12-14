import { siteConfig } from "../../lib/site";

export function AnnouncementBar() {
  return (
    <div className="bg-ink px-4 py-2.5 text-center font-sans text-[11px] uppercase tracking-[0.2em] text-ivory">
      Complimentary shipping to the {siteConfig.shippingRegions.join(", ")} on orders over $300
    </div>
  );
}