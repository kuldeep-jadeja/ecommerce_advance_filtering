// Storage Keys
const PRODUCTS_KEY = "products";
const COLLECTIONS_KEY = "collections";
const TAGS_KEY = "tags";

/*
|--------------------------------------------------------------------------
| Generic Helpers
|--------------------------------------------------------------------------
*/

/**
 * Read data from localStorage
 * Returns fallback value if data doesn't exist
 */
export function getItem(key, fallbackValue = []) {
    try {
        const data = localStorage.getItem(key);

        if (!data) {
            return fallbackValue;
        }

        return JSON.parse(data);
    } catch (error) {
        console.error(`Error reading ${key}`, error);
        return fallbackValue;
    }
}

/**
 * Save data to localStorage
 */
export function setItem(key, value) {
    try {
        localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
        console.error(`Error saving ${key}`, error);
    }
}

/**
 * Remove a key from localStorage
 */
export function removeItem(key) {
    localStorage.removeItem(key);
}

/*
|--------------------------------------------------------------------------
| Product Storage
|--------------------------------------------------------------------------
*/

export function getProducts() {
    return getItem(PRODUCTS_KEY);
}

export function saveProducts(products) {
    setItem(PRODUCTS_KEY, products);
}

/*
|--------------------------------------------------------------------------
| Collection Storage
|--------------------------------------------------------------------------
*/

export function getCollections() {
    return getItem(COLLECTIONS_KEY);
}

export function saveCollections(collections) {
    setItem(COLLECTIONS_KEY, collections);
}

/*
|--------------------------------------------------------------------------
| Tag Storage
|--------------------------------------------------------------------------
*/

export function getTags() {
    return getItem(TAGS_KEY);
}

export function saveTags(tags) {
    setItem(TAGS_KEY, tags);
}

/*
|--------------------------------------------------------------------------
| Utility
|--------------------------------------------------------------------------
*/

/**
 * Clears all application data
 */
export function clearAllData() {
    removeItem(PRODUCTS_KEY);
    removeItem(COLLECTIONS_KEY);
    removeItem(TAGS_KEY);
}