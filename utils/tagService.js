import {
    getTags,
    saveTags,
    getProducts,
    saveProducts,
} from "./storage";

/*
|--------------------------------------------------------------------------
| Get All Tags
|--------------------------------------------------------------------------
*/

/**
 * Returns all tags
 */
export function getAllTags() {
    return getTags();
}

/*
|--------------------------------------------------------------------------
| Get Tag By Id
|--------------------------------------------------------------------------
*/

/**
 * Find tag by ID
 */
export function getTagById(tagId) {
    const tags = getTags();

    return tags.find(
        (tag) => tag.id === tagId
    );
}

/*
|--------------------------------------------------------------------------
| Create Tag
|--------------------------------------------------------------------------
*/

/**
 * Create a new tag
 */
export function createTag(name) {
    const tags = getTags();

    const newTag = {
        id: `tag_${Date.now()}`,
        name: name.trim(),
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
    };

    tags.push(newTag);

    saveTags(tags);

    return newTag;
}

/*
|--------------------------------------------------------------------------
| Update Tag
|--------------------------------------------------------------------------
*/

/**
 * Rename tag
 */
export function updateTag(
    tagId,
    newName
) {
    const tags = getTags();

    const updatedTags = tags.map((tag) => {
        if (tag.id !== tagId) {
            return tag;
        }

        return {
            ...tag,
            name: newName.trim(),
            updatedAt: new Date().toISOString(),
        };
    });

    saveTags(updatedTags);

    return updatedTags.find(
        (tag) => tag.id === tagId
    );
}

/*
|--------------------------------------------------------------------------
| Delete Tag
|--------------------------------------------------------------------------
*/

/**
 * Delete tag and cleanup products
 */
export function deleteTag(tagId) {
    /*
    --------------------------------------
    Remove tag
    --------------------------------------
    */

    const tags = getTags();

    const updatedTags = tags.filter(
        (tag) => tag.id !== tagId
    );

    saveTags(updatedTags);

    /*
    --------------------------------------
    Cleanup products
    --------------------------------------
    */

    removeTagFromProducts(tagId);
}

/*
|--------------------------------------------------------------------------
| Cleanup Logic
|--------------------------------------------------------------------------
*/

/**
 * Remove tag reference
 * from every product
 */
export function removeTagFromProducts(
    tagId
) {
    const products = getProducts();

    const updatedProducts = products.map(
        (product) => ({
            ...product,

            tagIds: product.tagIds.filter(
                (id) => id !== tagId
            ),
        })
    );

    saveProducts(updatedProducts);

    return updatedProducts;
}