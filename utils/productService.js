import {
    getProducts,
    saveProducts,
} from "./storage";

/*
|--------------------------------------------------------------------------
| Get All Products
|--------------------------------------------------------------------------
*/

/**
 * Returns all products
 */
export function getAllProducts() {
    return getProducts();
}

/*
|--------------------------------------------------------------------------
| Get Product By Id
|--------------------------------------------------------------------------
*/

/**
 * Find a product by ID
 */
export function getProductById(productId) {
    const products = getProducts();

    return products.find(
        (product) => product.id === productId
    );
}

/*
|--------------------------------------------------------------------------
| Create Product
|--------------------------------------------------------------------------
*/

/**
 * Create a new product
 */
export function createProduct(productData) {
    const products = getProducts();

    const newProduct = {
        id: `product_${Date.now()}`,
        name: productData.name,
        price: Number(productData.price),

        collectionIds: [
            ...new Set(productData.collectionIds || []),
        ],

        tagIds: [
            ...new Set(productData.tagIds || []),
        ],

        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
    };

    products.push(newProduct);

    saveProducts(products);

    return newProduct;
}

/*
|--------------------------------------------------------------------------
| Update Product
|--------------------------------------------------------------------------
*/

/**
 * Update existing product
 */
export function updateProduct(
    productId,
    updatedData
) {
    const products = getProducts();

    const updatedProducts = products.map(
        (product) => {
            if (product.id !== productId) {
                return product;
            }

            return {
                ...product,

                name: updatedData.name,
                price: Number(updatedData.price),

                collectionIds: [
                    ...new Set(
                        updatedData.collectionIds || []
                    ),
                ],

                tagIds: [
                    ...new Set(
                        updatedData.tagIds || []
                    ),
                ],

                updatedAt:
                    new Date().toISOString(),
            };
        }
    );

    saveProducts(updatedProducts);

    return updatedProducts.find(
        (product) => product.id === productId
    );
}

/*
|--------------------------------------------------------------------------
| Delete Product
|--------------------------------------------------------------------------
*/

/**
 * Delete product
 */
export function deleteProduct(productId) {
    const products = getProducts();

    const updatedProducts = products.filter(
        (product) => product.id !== productId
    );

    saveProducts(updatedProducts);
}

/*
|--------------------------------------------------------------------------
| Product Filtering
|--------------------------------------------------------------------------
*/

/**
 * Filter products using
 * collection + tag intersection logic
 */
export function filterProducts({
    collectionId,
    tagId,
}) {
    const products = getProducts();

    return products.filter((product) => {
        const matchesCollection =
            !collectionId ||
            product.collectionIds.includes(
                collectionId
            );

        const matchesTag =
            !tagId ||
            product.tagIds.includes(tagId);

        return (
            matchesCollection &&
            matchesTag
        );
    });
}