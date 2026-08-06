import ProductForm from "@/components/admin/ProductForm";

export default function NewProductPage() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-10">
      <h1 className="mb-6 text-2xl font-bold text-[var(--color-text)]">Produs nou</h1>
      <ProductForm />
    </div>
  );
}
