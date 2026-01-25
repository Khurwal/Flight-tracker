import CustomerForm from '@/components/CustomerForm';
import RecordsTable from '@/components/RecordsTable';
import prisma from '@/lib/prisma';

// Revalidate every 0 seconds (dynamic) or use unstable_noStore
export const dynamic = 'force-dynamic';

export default async function CustomersPage() {
    const customers = await prisma.customer.findMany({
        orderBy: { createdAt: 'desc' },
    });

    const columns = [
        { key: 'name', label: 'Name' },
        { key: 'email', label: 'Email' },
        { key: 'phone', label: 'Phone' },
        { key: 'company', label: 'Company' },
    ];

    return (
        <div className="max-w-4xl mx-auto">
            <h1 className="text-3xl font-black text-gray-900 mb-8 tracking-tight">Customer Management</h1>

            <div className="grid gap-12">
                <section>
                    <CustomerForm />
                </section>

                <section>
                    <RecordsTable
                        title="Customer Directory"
                        data={customers}
                        columns={columns}
                    />
                </section>
            </div>
        </div>
    );
}
