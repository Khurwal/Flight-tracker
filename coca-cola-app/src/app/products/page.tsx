import ProductForm from '@/components/ProductForm';
import RecordsTable from '@/components/RecordsTable';
import prisma from '@/lib/prisma';

export const dynamic = 'force-dynamic';

export default async function ProductsPage() {
    const products = await prisma.product.findMany({
        orderBy: { createdAt: 'desc' },
    });

    const columns = [
        { key: 'name', label: 'Product Name' },
        { key: 'sku', label: 'SKU' },
        { key: 'category', label: 'Category' },
        { key: 'stockLevel', label: 'Stock' },
    ];

    return (
        <div className="max-w-4xl mx-auto">
            <h1 className="text-3xl font-black text-gray-900 mb-8 tracking-tight">Product Management</h1>

            <div className="grid gap-12">
                <section>
                    <ProductForm />
                </section>

                <section>
                    <RecordsTable
                        title="Product Inventory"
                        data={products}
                        columns={columns}
                    />
                </section>
            </div>
        </div>
    );
}
