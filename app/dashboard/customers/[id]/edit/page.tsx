import pool from "@/lib/postgres";
import { notFound } from "next/navigation";
import CustomerForm from "@/components/CustomerForm";

async function getCustomer(id: string) {
  try {
    const result = await pool.query("SELECT * FROM customers WHERE id = $1", [id]);
    return result.rows[0] ?? null;
  } catch {
    return null;
  }
}

export default async function EditCustomerPage({ params }: { params: { id: string } }) {
  const customer = await getCustomer(params.id);
  if (!customer) notFound();

  return (
    <div className="max-w-xl mx-auto py-10 px-6">
      <h1 className="text-xl font-semibold mb-1">Edit Customer</h1>
      <p className="text-sm text-muted-foreground mb-6">
        Update the details for <span className="font-medium">{customer.name}</span>.
      </p>
      <CustomerForm customer={customer} />
    </div>
  );
}
