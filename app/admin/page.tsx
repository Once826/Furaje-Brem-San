import Link from "next/link";
import { getAllProducts } from "@/lib/products";
import DeleteProductButton from "@/components/admin/DeleteProductButton";
import LogoutButton from "@/components/admin/LogoutButton";

export default async function AdminDashboardPage() {
  const products = await getAllProducts();

  return (
    <div className="mx-auto max-w-6xl px-6 py-10">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-[var(--color-text)]">
          Produse ({products.length})
        </h1>
        <div className="flex items-center gap-3">
          <Link href="/admin/products/new" className="btn-primary">
            + Produs nou
          </Link>
          <LogoutButton />
        </div>
      </div>

      <div className="card mt-6 overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="bg-[var(--color-dark)] text-xs uppercase text-[var(--color-text-light)]">
            <tr>
              <th className="px-4 py-3">Nume</th>
              <th className="px-4 py-3">Categorie</th>
              <th className="px-4 py-3">Brand</th>
              <th className="px-4 py-3">Destinație</th>
              <th className="px-4 py-3">Ambalaj</th>
              <th className="px-4 py-3">Recomandat</th>
              <th className="px-4 py-3 text-right">Acțiuni</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--color-border)]">
            {products.map((product) => (
              <tr key={product.id} className="bg-[var(--color-surface)] hover:bg-[var(--color-background)]">
                <td className="px-4 py-3 font-medium text-[var(--color-text)]">
                  {product.name.ro}
                </td>
                <td className="px-4 py-3 text-[var(--color-text-muted)]">{product.category}</td>
                <td className="px-4 py-3 text-[var(--color-text-muted)]">{product.brand?.ro || "—"}</td>
                <td className="px-4 py-3 text-[var(--color-text-muted)]">
                  {product.targetAnimals.join(", ")}
                </td>
                <td className="px-4 py-3 text-[var(--color-text-muted)]">
                  {product.packageSizes.map((s) => s.ro).join(", ")}
                </td>
                <td className="px-4 py-3 text-[var(--color-text-muted)]">
                  {product.featured ? "Da" : "Nu"}
                </td>
                <td className="px-4 py-3 text-right">
                  <div className="flex justify-end gap-3">
                    <Link
                      href={`/admin/products/${product.id}/edit`}
                      className="font-medium text-[var(--color-primary)] hover:text-[var(--color-secondary)] hover:underline"
                    >
                      Editează
                    </Link>
                    <DeleteProductButton productId={product.id} />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
