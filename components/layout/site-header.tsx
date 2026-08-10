import Link from "next/link";
import Image from "next/image";
import { business } from "@/config/business";
import { publicRoutes } from "@/config/routes";

const primary = publicRoutes.filter((route) => route.navigation === "primary");

export function SiteHeader() {
  const approvedLogo = process.env.BRAND_LOGO_APPROVAL_VERSION === "owner-approved-v1";
  return (
    <header className="site-header">
      <a className="skip-link" href="#main">Skip to main content</a>
      <div className="topline">
        <div className="shell topline-inner">
          <span>Vehicle-glass service from one Coquitlam shop</span>
          <a href={business.phone.href}>Call {business.phone.display}</a>
        </div>
      </div>
      <div className="shell nav-row">
        <Link className="brand" href="/" aria-label="Rapid Auto Glass home">
          {approvedLogo ? (
            <Image className="brand-logo" src="/brand/rapid-auto-glass.svg" width={181} height={59} alt="Rapid Auto Glass" priority />
          ) : (
            <><span className="brand-rapid">Rapid</span><span className="brand-glass">auto glass</span><span className="dev-mark">development mark</span></>
          )}
        </Link>
        <nav aria-label="Primary navigation" className="desktop-nav">
          {primary.map((route) => <Link key={route.id} href={route.path}>{route.title.split(" |")[0].replace("Auto Glass ", "")}</Link>)}
        </nav>
        <div className="header-actions">
          <a className="button button-ghost call-action" href={business.phone.href}>Call</a>
          <Link className="button button-primary" href="/book">Request appointment</Link>
        </div>
        <details className="mobile-menu">
          <summary aria-label="Open site menu">Menu</summary>
          <nav aria-label="Mobile navigation">
            {primary.map((route) => <Link key={route.id} href={route.path}>{route.title.split(" |")[0]}</Link>)}
            <Link href="/contact">Contact</Link>
          </nav>
        </details>
      </div>
    </header>
  );
}
