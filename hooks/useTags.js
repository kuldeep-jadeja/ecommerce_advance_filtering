import { useEffect, useState } from "react";

import {
    getAllTags,
    getTagById,
    createTag,
    updateTag,
    deleteTag,
} from "../utils/tagService";

export default function useTags() {
    const [tags, setTags] = useState([]);

    /*
    |--------------------------------------------------------------------------
    | Load Tags
    |--------------------------------------------------------------------------
    */

    const loadTags = () => {
        const data = getAllTags();

        setTags(data);
    };

    /*
    |--------------------------------------------------------------------------
    | Initial Load
    |--------------------------------------------------------------------------
    */

    useEffect(() => {
        loadTags();
    }, []);

    /*
    |--------------------------------------------------------------------------
    | Create
    |--------------------------------------------------------------------------
    */

    const addTag = (name) => {
        const newTag = createTag(name);

        loadTags();

        return newTag;
    };

    /*
    |--------------------------------------------------------------------------
    | Update
    |--------------------------------------------------------------------------
    */

    const editTag = (
        tagId,
        newName
    ) => {
        const updatedTag = updateTag(
            tagId,
            newName
        );

        loadTags();

        return updatedTag;
    };

    /*
    |--------------------------------------------------------------------------
    | Delete
    |--------------------------------------------------------------------------
    */

    const removeTag = (tagId) => {
        deleteTag(tagId);

        loadTags();
    };

    /*
    |--------------------------------------------------------------------------
    | Single Tag
    |--------------------------------------------------------------------------
    */

    const getTag = (tagId) => {
        return getTagById(tagId);
    };

    /*
    |--------------------------------------------------------------------------
    | Return API
    |--------------------------------------------------------------------------
    */

    return {
        tags,

        loadTags,

        addTag,

        editTag,

        removeTag,

        getTag,
    };
}