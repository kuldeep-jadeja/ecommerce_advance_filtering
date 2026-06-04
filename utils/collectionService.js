import {
    getCollections,
    saveCollections,
    getProducts,
    saveProducts,
} from "./storage";

/*
|--------------------------------------------------------------------------
| Get All Collections
|--------------------------------------------------------------------------
*/

/**
 * Returns all collections
 */
export function getAllCollections() {
    return getCollections();
}

/*
|--------------------------------------------------------------------------
| Get Collection By Id
|--------------------------------------------------------------------------
*/

/**
 * Find collection by ID
 */
export function getCollectionById(collectionId) {
    const collections = getCollections();

    return collections.find(
        (collection) => collection.id === collectionId
    );
}

/*
|--------------------------------------------------------------------------
| Create Collection
|--------------------------------------------------------------------------
*/

/**
 * Create a new collection
 */
export function createCollection(name) {
    const collections = getCollections();

    const newCollection = {
        id: `collection_${Date.now()}`,
        name: name.trim(),
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
    };

    collections.push(newCollection);

    saveCollections(collections);

    return newCollection;
}

/*
|--------------------------------------------------------------------------
| Update Collection
|--------------------------------------------------------------------------
*/

/**
 * Rename collection
 */
export function updateCollection(
    collectionId,
    newName
) {
    const collections = getCollections();

    const updatedCollections = collections.map(
        (collection) => {
            if (collection.id !== collectionId) {
                return collection;
            }

            return {
                ...collection,
                name: newName.trim(),
                updatedAt: new Date().toISOString(),
            };
        }
    );

    saveCollections(updatedCollections);

    return updatedCollections.find(
        (collection) => collection.id === collectionId
    );
}

/*
|--------------------------------------------------------------------------
| Delete Collection
|--------------------------------------------------------------------------
*/

/**
 * Delete collection and clean products
 */
export function deleteCollection(
    collectionId
) {
    /*
    --------------------------------------
    Remove collection
    --------------------------------------
    */

    const collections = getCollections();

    const updatedCollections =
        collections.filter(
            (collection) =>
                collection.id !== collectionId
        );

    saveCollections(updatedCollections);

    /*
    --------------------------------------
    Cleanup products
    --------------------------------------
    */

    removeCollectionFromProducts(
        collectionId
    );
}

/*
|--------------------------------------------------------------------------
| Cleanup Logic
|--------------------------------------------------------------------------
*/

/**
 * Remove collection reference
 * from every product
 */
export function removeCollectionFromProducts(
    collectionId
) {
    const products = getProducts();

    const updatedProducts = products.map(
        (product) => ({
            ...product,

            collectionIds:
                product.collectionIds.filter(
                    (id) => id !== collectionId
                ),
        })
    );

    saveProducts(updatedProducts);

    return updatedProducts;
}