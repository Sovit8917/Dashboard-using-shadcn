import CustomerForm from "@/components/CustomerForm";

export default function NewCustomerPage() {
  return (
    <div className="max-w-xl mx-auto py-10 px-6">
      <h1 className="text-xl font-semibold mb-1">Add New Customer</h1>
      <p className="text-sm text-muted-foreground mb-6">
        Fill in the information to create a new customer.
      </p>
      <CustomerForm customer={null} />
    </div>
  );
}
