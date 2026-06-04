import { useEffect, useState } from "react";

import {
    getAllProducts,
    getProductById,
    createProduct,
    updateProduct,
    deleteProduct,
    filterProducts,
} from "../utils/productService";

export default function useProducts() {
    const [products, setProducts] = useState([]);

    /*
    |--------------------------------------------------------------------------
    | Load Products
    |--------------------------------------------------------------------------
    */

    const loadProducts = () => {
        const data = getAllProducts();

        setProducts(data);
    };

    /*
    |--------------------------------------------------------------------------
    | Initial Load
    |--------------------------------------------------------------------------
    */

    useEffect(() => {
        loadProducts();
    }, []);

    /*
    |--------------------------------------------------------------------------
    | Create
    |--------------------------------------------------------------------------
    */

    const addProduct = (productData) => {
        const newProduct =
            createProduct(productData);

        loadProducts();

        return newProduct;
    };

    /*
    |--------------------------------------------------------------------------
    | Update
    |--------------------------------------------------------------------------
    */

    const editProduct = (
        productId,
        productData
    ) => {
        const updatedProduct =
            updateProduct(
                productId,
                productData
            );

        loadProducts();

        return updatedProduct;
    };

    /*
    |--------------------------------------------------------------------------
    | Delete
    |--------------------------------------------------------------------------
    */

    const removeProduct = (
        productId
    ) => {
        deleteProduct(productId);

        loadProducts();
    };

    /*
    |--------------------------------------------------------------------------
    | Single Product
    |--------------------------------------------------------------------------
    */

    const getProduct = (
        productId
    ) => {
        return getProductById(
            productId
        );
    };

    /*
    |--------------------------------------------------------------------------
    | Filtering
    |--------------------------------------------------------------------------
    */

    const getFilteredProducts = (
        filters
    ) => {
        return filterProducts(
            filters
        );
    };

    /*
    |--------------------------------------------------------------------------
    | Return API
    |--------------------------------------------------------------------------
    */

    return {
        products,

        loadProducts,

        addProduct,

        editProduct,

        removeProduct,

        getProduct,

        getFilteredProducts,
    };
}