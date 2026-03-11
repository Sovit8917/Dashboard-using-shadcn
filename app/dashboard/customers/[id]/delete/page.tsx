import pool from "@/lib/postgres";
import { notFound } from "next/navigation";
import DeleteCustomerForm from "@/components/DeleteCustomerForm";

async function getCustomer(id: string) {
  try {
    const result = await pool.query("SELECT * FROM customers WHERE id = $1", [id]);
    return result.rows[0] ?? null;
  } catch {
    return null;
  }
}

export default async function DeleteCustomerPage({
  params,
}: {
  params: { id: string };
}) {
  const customer = await getCustomer(params.id);
  if (!customer) notFound();

  return (
    <div className="max-w-md mx-auto py-10 px-6">
      <h1 className="text-xl font-semibold mb-6">Delete Customer</h1>
      <DeleteCustomerForm customer={customer} />
    </div>
  );
}
