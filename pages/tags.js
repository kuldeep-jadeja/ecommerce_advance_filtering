import { useState } from "react";

import useTags from "../hooks/useTags";

import TagForm from "../components/tags/TagForm";
import TagList from "../components/tags/TagList";

import ConfirmDialog from "../components/common/ConfirmDialog";

export default function TagsPage() {
    const {
        tags,
        addTag,
        editTag,
        removeTag,
    } = useTags();

    const [
        editingTag,
        setEditingTag,
    ] = useState(null);

    const [
        tagToDelete,
        setTagToDelete,
    ] = useState(null);

    /*
    |--------------------------------------------------------------------------
    | Create / Update
    |--------------------------------------------------------------------------
    */

    const handleSubmit = ({
        name,
    }) => {
        if (editingTag) {
            editTag(
                editingTag.id,
                name
            );

            setEditingTag(
                null
            );

            return;
        }

        addTag(name);
    };

    /*
    |--------------------------------------------------------------------------
    | Delete
    |--------------------------------------------------------------------------
    */

    const confirmDelete = () => {
        removeTag(
            tagToDelete.id
        );

        setTagToDelete(
            null
        );
    };

    return (
        <div className="page-container">
            <header className="page-header">
                <p className="eyebrow">
                    Product metadata
                </p>

                <h1>Tags</h1>

                <p>
                    Manage reusable tags. Removed tags are cleaned from all products that used them.
                </p>
            </header>

            <TagForm
                tags={tags}
                initialData={
                    editingTag
                }
                onSubmit={
                    handleSubmit
                }
                onCancel={() =>
                    setEditingTag(null)
                }
            />

            <TagList
                tags={tags}
                onEdit={
                    setEditingTag
                }
                onDelete={
                    setTagToDelete
                }
            />

            {tagToDelete && (
                <ConfirmDialog
                    title="Delete Tag"
                    message="This tag will be removed from all products."
                    onConfirm={
                        confirmDelete
                    }
                    onCancel={() =>
                        setTagToDelete(
                            null
                        )
                    }
                />
            )}
        </div>
    );
}
