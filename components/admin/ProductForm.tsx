"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import {
  CATEGORIES,
  TARGET_ANIMALS,
  type Category,
  type Product,
  type TargetAnimal,
} from "@/lib/product-constants";

type ProductFormValues = {
  category: Category;
  targetAnimals: TargetAnimal[];
  packageSizesRo: string;
  packageSizesHu: string;
  brandRo: string;
  brandHu: string;
  slug: string;
  featured: boolean;
  images: string[];
  nameRo: string;
  nameHu: string;
  descriptionRo: string;
  descriptionHu: string;
};

function toFormValues(product?: Product): ProductFormValues {
  return {
    category: product?.category ?? CATEGORIES[0],
    targetAnimals: product?.targetAnimals ?? [],
    packageSizesRo: product?.packageSizes.map((s) => s.ro).join(", ") ?? "",
    packageSizesHu: product?.packageSizes.map((s) => s.hu).join(", ") ?? "",
    brandRo: product?.brand?.ro ?? "",
    brandHu: product?.brand?.hu ?? "",
    slug: product?.slug ?? "",
    featured: product?.featured ?? false,
    images: product?.images ?? [],
    nameRo: product?.name.ro ?? "",
    nameHu: product?.name.hu ?? "",
    descriptionRo: product?.description.ro ?? "",
    descriptionHu: product?.description.hu ?? "",
  };
}

export default function ProductForm({ product }: { product?: Product }) {
  const router = useRouter();
  const isEdit = Boolean(product);
  const [values, setValues] = useState<ProductFormValues>(() =>
    toFormValues(product)
  );
  const [uploading, setUploading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function toggleAnimal(animal: TargetAnimal) {
    setValues((v) => ({
      ...v,
      targetAnimals: v.targetAnimals.includes(animal)
        ? v.targetAnimals.filter((a) => a !== animal)
        : [...v.targetAnimals, animal],
    }));
  }

  function removeImage(img: string) {
    setValues((v) => ({ ...v, images: v.images.filter((i) => i !== img) }));
  }

  async function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const files = e.target.files;
    if (!files || files.length === 0) return;
    setUploading(true);
    setError(null);
    try {
      const uploaded: string[] = [];
      for (const file of Array.from(files)) {
        const formData = new FormData();
        formData.append("file", file);
        const res = await fetch("/api/admin/upload", {
          method: "POST",
          body: formData,
        });
        const data = await res.json();
        if (!res.ok) {
          throw new Error(data.error ?? "Încărcarea a eșuat.");
        }
        uploaded.push(data.path);
      }
      setValues((v) => ({ ...v, images: [...v.images, ...uploaded] }));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Încărcarea a eșuat.");
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    if (!values.nameRo.trim() || !values.nameHu.trim()) {
      setError("Numele produsului este obligatoriu în ambele limbi.");
      return;
    }
    const sizesRo = values.packageSizesRo.split(",").map((s) => s.trim()).filter(Boolean);
    const sizesHu = values.packageSizesHu.split(",").map((s) => s.trim()).filter(Boolean);
    if (!values.slug.trim() || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(values.slug.trim())) {
      setError("Completați un URL în engleză, folosind litere mici, cifre și cratime.");
      return;
    }
    if (sizesRo.length === 0 || sizesRo.length !== sizesHu.length || sizesRo.some((s, i) => !sizesHu[i])) {
      setError("Introduceți cel puțin o dimensiune de ambalaj.");
      return;
    }
    if (values.images.length === 0) {
      setError("Adăugați cel puțin o imagine.");
      return;
    }

    const payload = {
      category: values.category,
      slug: values.slug.trim(),
      targetAnimals: values.targetAnimals,
      packageSizes: sizesRo.map((ro, i) => ({ ro, hu: sizesHu[i] })),
      brand: values.brandRo.trim() || values.brandHu.trim()
        ? { ro: values.brandRo.trim(), hu: values.brandHu.trim() } : undefined,
      featured: values.featured,
      images: values.images,
      name: { ro: values.nameRo.trim(), hu: values.nameHu.trim() },
      description: {
        ro: values.descriptionRo.trim(),
        hu: values.descriptionHu.trim(),
      },
    };

    setSubmitting(true);
    try {
      const url = isEdit
        ? `/api/admin/products/${product!.id}`
        : "/api/admin/products";
      const method = isEdit ? "PUT" : "POST";
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error ?? "Salvarea a eșuat.");
      }
      router.push("/admin");
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Salvarea a eșuat.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="card mx-auto max-w-2xl space-y-6 p-8"
    >
      {error && (
        <p className="rounded bg-[var(--color-error)]/10 px-3 py-2 text-sm text-[var(--color-error)]">
          {error}
        </p>
      )}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <label className="block text-sm font-medium text-[var(--color-text)] sm:col-span-2">
          English URL slug
          <input type="text" required value={values.slug} onChange={(e) => setValues((v) => ({ ...v, slug: e.target.value }))} placeholder="protamino-classico" className="input-field mt-1" />
        </label>
        <label className="block text-sm font-medium text-[var(--color-text)]">
          Nume (RO)
          <input
            type="text"
            required
            value={values.nameRo}
            onChange={(e) =>
              setValues((v) => ({ ...v, nameRo: e.target.value }))
            }
            className="input-field mt-1"
          />
        </label>
        <label className="block text-sm font-medium text-[var(--color-text)]">
          Nume (HU)
          <input
            type="text"
            required
            value={values.nameHu}
            onChange={(e) =>
              setValues((v) => ({ ...v, nameHu: e.target.value }))
            }
            className="input-field mt-1"
          />
        </label>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <label className="block text-sm font-medium text-[var(--color-text)]">
          Descriere (RO)
          <textarea
            rows={3}
            value={values.descriptionRo}
            onChange={(e) =>
              setValues((v) => ({ ...v, descriptionRo: e.target.value }))
            }
            className="input-field mt-1"
          />
        </label>
        <label className="block text-sm font-medium text-[var(--color-text)]">
          Descriere (HU)
          <textarea
            rows={3}
            value={values.descriptionHu}
            onChange={(e) =>
              setValues((v) => ({ ...v, descriptionHu: e.target.value }))
            }
            className="input-field mt-1"
          />
        </label>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <label className="block text-sm font-medium text-[var(--color-text)]">
          Categorie
          <select
            value={values.category}
            onChange={(e) =>
              setValues((v) => ({ ...v, category: e.target.value as Category }))
            }
            className="input-field mt-1"
          >
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </label>

        <label className="block text-sm font-medium text-[var(--color-text)]">
          Brand (RO)
          <input
            type="text"
            placeholder="ex: Brem"
            value={values.brandRo}
            onChange={(e) =>
              setValues((v) => ({ ...v, brandRo: e.target.value }))
            }
            className="input-field mt-1"
          />
        </label>
        <label className="block text-sm font-medium text-[var(--color-text)]">
          Brand (HU)
          <input type="text" value={values.brandHu} onChange={(e) => setValues((v) => ({ ...v, brandHu: e.target.value }))} className="input-field mt-1" />
        </label>
      </div>

      <fieldset>
        <legend className="text-sm font-medium text-[var(--color-text)]">Destinație</legend>
        <div className="mt-2 flex flex-wrap gap-3">
          {TARGET_ANIMALS.map((animal) => (
            <label
              key={animal}
              className="flex items-center gap-2 text-sm text-[var(--color-text)]"
            >
              <input
                type="checkbox"
                checked={values.targetAnimals.includes(animal)}
                onChange={() => toggleAnimal(animal)}
                className="accent-[var(--color-primary)]"
              />
              {animal}
            </label>
          ))}
        </div>
      </fieldset>

      <label className="block text-sm font-medium text-[var(--color-text)]">
        Dimensiuni ambalaj (RO, separate prin virgulă)
        <input
          type="text"
          placeholder="25kg, 40kg, bulk"
          value={values.packageSizesRo}
          onChange={(e) =>
            setValues((v) => ({ ...v, packageSizesRo: e.target.value }))
          }
          className="input-field mt-1"
        />
      </label>
      <label className="block text-sm font-medium text-[var(--color-text)]">
        Dimensiuni ambalaj (HU, separate prin virgulă)
        <input type="text" value={values.packageSizesHu} onChange={(e) => setValues((v) => ({ ...v, packageSizesHu: e.target.value }))} className="input-field mt-1" />
      </label>

      <label className="flex items-center gap-2 text-sm font-medium text-[var(--color-text)]">
        <input
          type="checkbox"
          checked={values.featured}
          onChange={(e) =>
            setValues((v) => ({ ...v, featured: e.target.checked }))
          }
          className="accent-[var(--color-primary)]"
        />
        Produs recomandat (apare pe pagina principală)
      </label>

      <div>
        <span className="block text-sm font-medium text-[var(--color-text)]">Imagini</span>
        <div className="mt-2 flex flex-wrap gap-3">
          {values.images.map((img) => (
            <div key={img} className="relative">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={img}
                alt=""
                className="h-20 w-20 rounded border border-[var(--color-border)] object-cover"
              />
              <button
                type="button"
                onClick={() => removeImage(img)}
                className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-[var(--color-error)] text-xs text-white"
                aria-label="Elimină imaginea"
              >
                ×
              </button>
            </div>
          ))}
        </div>
        <input
          type="file"
          accept="image/png,image/jpeg,image/webp"
          multiple
          onChange={handleFileChange}
          disabled={uploading}
          className="mt-3 text-sm"
        />
        {uploading && (
          <p className="mt-1 text-xs text-[var(--color-text-muted)]">Se încarcă...</p>
        )}
      </div>

      <div className="flex justify-end gap-3">
        <button
          type="button"
          onClick={() => router.push("/admin")}
          disabled={submitting}
          className="btn-outline"
        >
          Anulează
        </button>
        <button
          type="submit"
          disabled={submitting || uploading}
          className="btn-primary"
        >
          {submitting ? "Se salvează..." : "Salvează"}
        </button>
      </div>
    </form>
  );
}
