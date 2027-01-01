import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CATEGORIES, PRODUCTS, getCategoryBySlug } from "@/data/products";
import { CollectionPageClient } from "@/components/CollectionPageClient";

interface CollectionPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return CATEGORIES.map((cat) => ({
    slug: cat.slug,
  }));
}

export async function generateMetadata({ params }: CollectionPageProps): Promise<Metadata> {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);
  if (!category) {
    return {
      title: "Collection not found, Maison Maré",
    };
  }
  return {
    title: `${category.label}, Maison Maré`,
    description: category.heroSummary,
  };
}

export default async function CollectionPage({ params }: CollectionPageProps) {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);

  if (!category) {
    notFound();
  }

  const collectionProducts = PRODUCTS.filter((p) => p.category === category.slug);

  return (
    <CollectionPageClient
      label={category.label}
      heroSummary={category.heroSummary}
      products={collectionProducts}
    />
  );
}
