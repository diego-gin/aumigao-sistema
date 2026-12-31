"use client";

import { useEffect } from "react";
import { useParams, useRouter, notFound } from "next/navigation";
import AnimalDetails from "@/features/animals/components/AnimalDetails";
import { useAnimal } from "@/features/animals/hooks/useAnimal";
import { getAnimalUrl } from "@/features/animals/utils/urls";

interface AnimalPageProps {
  id: number;
  slug: string;
}

function AnimalPage({ id, slug }: AnimalPageProps) {
  const router = useRouter();
  const { animal, loading, error } = useAnimal(id);

  const canonicalUrl =
    animal?.status === "AVAILABLE" ? getAnimalUrl(animal) : null;

  const currentUrl = `/adote/animal/${id}/${slug}`;

  useEffect(() => {
    if (canonicalUrl && canonicalUrl !== currentUrl) {
      router.replace(canonicalUrl);
    }
  }, [canonicalUrl, currentUrl, router]);

  if (loading) {
    return <p>Carregando animal...</p>;
  }

  if (error) {
    return <p role="alert">{error}</p>;
  }

  if (!animal || animal.status !== "AVAILABLE") {
    notFound();
  }

  return <AnimalDetails animal={animal} />;
}

export default function AnimalDetailsPage() {
  const params = useParams<{ id: string; slug: string }>();
  const id = Number(params.id);

  if (!/^[1-9]\d*$/.test(params.id) || !Number.isSafeInteger(id)) {
    notFound();
  }

  return <AnimalPage key={id} id={id} slug={params.slug} />;
}