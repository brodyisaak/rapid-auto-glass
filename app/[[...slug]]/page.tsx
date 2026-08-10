import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Breadcrumb, type BreadcrumbItem } from "@/components/content/breadcrumb";
import { ContentPage } from "@/components/content/content-page";
import { HomePage } from "@/components/content/home-page";
import { JsonLd } from "@/components/seo/json-ld";
import { business } from "@/config/business";
import { getRoute, publicRoutes } from "@/config/routes";
import { homeContent, pageContent } from "@/content/pages";
import { pageGraph } from "@/lib/seo/schema";

interface PageProps { params: Promise<{ slug?: string[] }> }

function pathFromSlug(slug?: string[]) {
  return slug?.length ? `/${slug.join("/")}` : "/";
}

function shortName(title: string) {
  return title.split(" |")[0].replace(" in Coquitlam", "").replace(" | Coquitlam", "");
}

function breadcrumbsFor(path: string): BreadcrumbItem[] {
  if (path === "/") return [{ name: "Home", path: "/" }];
  const items: BreadcrumbItem[] = [{ name: "Home", path: "/" }];
  if (path.startsWith("/services/")) items.push({ name: "Services", path: "/services" });
  if (path.startsWith("/resources/")) items.push({ name: "Resources", path: "/resources" });
  if (path.startsWith("/service-areas/")) items.push({ name: "Service areas", path: "/service-areas" });
  const route = getRoute(path);
  if (route) items.push({ name: shortName(route.title), path });
  return items;
}

export async function generateStaticParams() {
  return publicRoutes
    .filter((route) => !["book", "thank-you"].includes(route.id))
    .map((route) => ({ slug: route.path === "/" ? [] : route.path.slice(1).split("/") }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const path = pathFromSlug(slug);
  const route = getRoute(path);
  if (!route || route.feature || route.id === "book" || route.id === "thank-you") return {};
  const canonical = path === "/" ? "/" : path;
  return {
    title: route.title.includes("Rapid Auto Glass") ? { absolute: route.title } : route.title,
    description: route.description,
    alternates: { canonical },
    openGraph: { title: route.title, description: route.description, url: canonical },
  };
}

export default async function MarketingPage({ params }: PageProps) {
  const { slug } = await params;
  const path = pathFromSlug(slug);
  const route = getRoute(path);
  if (!route || route.feature || route.id === "book" || route.id === "thank-you") notFound();

  const breadcrumbs = breadcrumbsFor(path);
  if (path === "/") {
    return <><JsonLd data={pageGraph(route, breadcrumbs, homeContent.faq)} /><HomePage /></>;
  }

  const content = pageContent[route.id];
  if (!content) notFound();

  return (
    <>
      <JsonLd data={pageGraph(route, breadcrumbs, route.id === "faq" ? content.faq : undefined)} />
      <Breadcrumb items={breadcrumbs} />
      <ContentPage content={content} showServices={route.id === "services"} />
      {process.env.VERCEL_ENV !== "production" && route.id === "gallery" && (
        <p className="preview-only-note shell">Preview note: current photography is an owner-supplied launch dependency.</p>
      )}
      <span className="sr-only">Canonical URL: {business.canonicalOrigin}{path}</span>
    </>
  );
}
