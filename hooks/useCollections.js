import { useEffect, useState } from "react";

import {
    getAllCollections,
    getCollectionById,
    createCollection,
    updateCollection,
    deleteCollection,
} from "../utils/collectionService";

export default function useCollections() {
    const [collections, setCollections] =
        useState([]);

    /*
    |--------------------------------------------------------------------------
    | Load Collections
    |--------------------------------------------------------------------------
    */

    const loadCollections = () => {
        const data =
            getAllCollections();

        setCollections(data);
    };

    /*
    |--------------------------------------------------------------------------
    | Initial Load
    |--------------------------------------------------------------------------
    */

    useEffect(() => {
        loadCollections();
    }, []);

    /*
    |--------------------------------------------------------------------------
    | Create
    |--------------------------------------------------------------------------
    */

    const addCollection = (name) => {
        const newCollection =
            createCollection(name);

        loadCollections();

        return newCollection;
    };

    /*
    |--------------------------------------------------------------------------
    | Update
    |--------------------------------------------------------------------------
    */

    const editCollection = (
        collectionId,
        newName
    ) => {
        const updatedCollection =
            updateCollection(
                collectionId,
                newName
            );

        loadCollections();

        return updatedCollection;
    };

    /*
    |--------------------------------------------------------------------------
    | Delete
    |--------------------------------------------------------------------------
    */

    const removeCollection = (
        collectionId
    ) => {
        deleteCollection(
            collectionId
        );

        loadCollections();
    };

    /*
    |--------------------------------------------------------------------------
    | Single Collection
    |--------------------------------------------------------------------------
    */

    const getCollection = (
        collectionId
    ) => {
        return getCollectionById(
            collectionId
        );
    };

    /*
    |--------------------------------------------------------------------------
    | Return API
    |--------------------------------------------------------------------------
    */

    return {
        collections,

        loadCollections,

        addCollection,

        editCollection,

        removeCollection,

        getCollection,
    };
}