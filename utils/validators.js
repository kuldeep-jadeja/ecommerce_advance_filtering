/*
|--------------------------------------------------------------------------
| Product Validation
|--------------------------------------------------------------------------
*/

/**
 * Validate product data
 */
export function validateProduct(
    productData
) {
    const errors = {};

    /*
    ----------------------------------
    Name
    ----------------------------------
    */

    if (!productData.name?.trim()) {
        errors.name =
            "Product name is required";
    }

    /*
    ----------------------------------
    Price
    ----------------------------------
    */

    const price = Number(
        productData.price
    );

    if (Number.isNaN(price)) {
        errors.price =
            "Price must be a number";
    }

    if (price < 0) {
        errors.price =
            "Price cannot be negative";
    }

    return {
        isValid:
            Object.keys(errors).length === 0,

        errors,
    };
}

/*
|--------------------------------------------------------------------------
| Collection Validation
|--------------------------------------------------------------------------
*/

/**
 * Validate collection
 */
export function validateCollection(
    name,
    collections = [],
    currentCollectionId = null
) {
    const errors = {};

    const trimmedName =
        name?.trim();

    /*
    ----------------------------------
    Empty Name
    ----------------------------------
    */

    if (!trimmedName) {
        errors.name =
            "Collection name is required";
    }

    /*
    ----------------------------------
    Duplicate Name
    ----------------------------------
    */

    const exists =
        collections.some(
            (collection) =>
                collection.id !== currentCollectionId &&
                collection.name.toLowerCase() ===
                trimmedName?.toLowerCase()
        );

    if (exists) {
        errors.name =
            "Collection already exists";
    }

    return {
        isValid:
            Object.keys(errors).length === 0,

        errors,
    };
}

/*
|--------------------------------------------------------------------------
| Tag Validation
|--------------------------------------------------------------------------
*/

/**
 * Validate tag
 */
export function validateTag(
    name,
    tags = [],
    currentTagId = null
) {
    const errors = {};

    const trimmedName =
        name?.trim();

    /*
    ----------------------------------
    Empty Name
    ----------------------------------
    */

    if (!trimmedName) {
        errors.name =
            "Tag name is required";
    }

    /*
    ----------------------------------
    Duplicate Name
    ----------------------------------
    */

    const exists = tags.some(
        (tag) =>
            tag.id !== currentTagId &&
            tag.name.toLowerCase() ===
            trimmedName?.toLowerCase()
    );

    if (exists) {
        errors.name =
            "Tag already exists";
    }

    return {
        isValid:
            Object.keys(errors).length === 0,

        errors,
    };
}
