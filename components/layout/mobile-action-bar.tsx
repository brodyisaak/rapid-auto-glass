import Link from "next/link";
import { business } from "@/config/business";

export function MobileActionBar() {
  return (
    <nav className="mobile-action-bar" aria-label="Quick actions">
      <a href={business.phone.href}>Call</a>
      <Link href="/book">Request appointment</Link>
    </nav>
  );
}
