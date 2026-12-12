import { StoneHouseScrollHero } from "@/components/ui/stone-house-scroll-hero";

const FONTS =
  "https://fonts.googleapis.com/css2?family=Albert+Sans:wght@300;400;500;600&family=Instrument+Serif:ital@0;1&display=swap";

export default function StoneHouseScrollHeroDemo() {
  return (
    <div
      className="w-full"
      style={{
        fontFamily: '"Albert Sans", ui-sans-serif, system-ui, sans-serif',
      }}
    >
      <link rel="stylesheet" href={FONTS} />
      <StoneHouseScrollHero />
    </div>
  );
}

