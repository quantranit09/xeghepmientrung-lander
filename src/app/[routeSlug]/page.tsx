import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import { XeGhepRouteContent } from "@/content/XeGhepRouteContent";
import { xeGhepContentRoute } from "@/content/routes";
import { xeGhepRouteBySlug, xeGhepRoutePages } from "@/content/xe-ghep-routes";

type XeGhepRoutePageProps = {
  params: Promise<{
    routeSlug: string;
  }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return xeGhepRoutePages.map((page) => ({ routeSlug: page.pathSlug }));
}

export async function generateMetadata({ params }: XeGhepRoutePageProps): Promise<Metadata> {
  const { routeSlug } = await params;
  const page = xeGhepRouteBySlug(routeSlug);
  if (!page) return {};
  return xeGhepContentRoute(page).metadata;
}

export default async function XeGhepRoutePage({ params }: XeGhepRoutePageProps) {
  const { routeSlug } = await params;
  const page = xeGhepRouteBySlug(routeSlug);
  if (!page) notFound();
  const route = xeGhepContentRoute(page);

  return (
    <>
      <JsonLd id={route.id} items={route.jsonLd} />
      <XeGhepRouteContent page={page} />
    </>
  );
}
