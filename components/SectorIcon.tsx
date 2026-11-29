import type { SectorSlug } from "@/types/content";
import { BankIcon, BulbIcon, LeafIcon, NewsIcon, RocketIcon, StoreIcon } from "./icons";

const SECTOR_ICONS: Record<SectorSlug, typeof StoreIcon> = {
  "food-and-agriculture": LeafIcon,
  "tourism-and-hospitality": StoreIcon,
  energy: BulbIcon,
  "infrastructure-and-connectivity": RocketIcon,
  "finance-and-investment": BankIcon,
};

export function SectorIcon({ sector, className }: { sector?: SectorSlug; className?: string }) {
  const Icon = sector ? SECTOR_ICONS[sector] : NewsIcon;
  return <Icon className={className} />;
}
