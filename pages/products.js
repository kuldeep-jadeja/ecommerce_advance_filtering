import { useMemo, useState } from "react";

import useProducts from "../hooks/useProducts";
import useCollections from "../hooks/useCollections";
import useTags from "../hooks/useTags";

import ProductForm from "../components/products/ProductForm";
import ProductFilters from "../components/products/ProductFilters";
import ProductTable from "../components/products/ProductTable";

import ConfirmDialog from "../components/common/ConfirmDialog";

export default function ProductsPage() {
    const {
        products,
        addProduct,
        editProduct,
        removeProduct,
    } = useProducts();

    const { collections } =
        useCollections();

    const { tags } = useTags();

    const [
        editingProduct,
        setEditingProduct,
    ] = useState(null);

    const [
        productToDelete,
        setProductToDelete,
    ] = useState(null);

    const [filters, setFilters] =
        useState({
            collectionId: "",
            tagId: "",
        });

    /*
    |--------------------------------------------------------------------------
    | Create / Update
    |--------------------------------------------------------------------------
    */

    const handleSubmit = (
        productData
    ) => {
        if (editingProduct) {
            editProduct(
                editingProduct.id,
                productData
            );

            setEditingProduct(
                null
            );

            return;
        }

        addProduct(productData);
    };

    /*
    |--------------------------------------------------------------------------
    | Delete
    |--------------------------------------------------------------------------
    */

    const confirmDelete = () => {
        removeProduct(
            productToDelete.id
        );

        setProductToDelete(
            null
        );
    };

    /*
    |--------------------------------------------------------------------------
    | Reset Filters
    |--------------------------------------------------------------------------
    */

    const resetFilters = () => {
        setFilters({
            collectionId: "",
            tagId: "",
        });
    };

    /*
    |--------------------------------------------------------------------------
    | Filtered Products
    |--------------------------------------------------------------------------
    */

    const filteredProducts =
        useMemo(() => {
            return products.filter(
                (product) => {
                    const matchesCollection =
                        !filters.collectionId ||
                        product.collectionIds.includes(
                            filters.collectionId
                        );

                    const matchesTag =
                        !filters.tagId ||
                        product.tagIds.includes(
                            filters.tagId
                        );

                    return (
                        matchesCollection &&
                        matchesTag
                    );
                }
            );
        }, [
            products,
            filters,
        ]);

    return (
        <div className="page-container">
            <header className="page-header">
                <p className="eyebrow">
                    Catalog control
                </p>

                <h1>Products</h1>

                <p>
                    Create products, assign collections and tags, then narrow the table with intersection filters.
                </p>
            </header>

            <ProductForm
                collections={
                    collections
                }
                tags={tags}
                initialData={
                    editingProduct
                }
                onSubmit={
                    handleSubmit
                }
                onCancel={() =>
                    setEditingProduct(null)
                }
            />

            <ProductFilters
                collections={
                    collections
                }
                tags={tags}
                filters={filters}
                onFilterChange={
                    setFilters
                }
                onReset={
                    resetFilters
                }
            />

            <ProductTable
                products={
                    filteredProducts
                }
                collections={
                    collections
                }
                tags={tags}
                onEdit={
                    setEditingProduct
                }
                onDelete={
                    setProductToDelete
                }
            />

            {productToDelete && (
                <ConfirmDialog
                    title="Delete Product"
                    message="Are you sure you want to delete this product?"
                    onConfirm={
                        confirmDelete
                    }
                    onCancel={() =>
                        setProductToDelete(
                            null
                        )
                    }
                />
            )}
        </div>
    );
}
