import { useState } from "react";
import useCollections from "../hooks/useCollections";
import CollectionForm from "../components/collections/CollectionForm";
import CollectionList from "../components/collections/CollectionList";
import ConfirmDialog from "../components/common/ConfirmDialog";

export default function CollectionsPage() {
    const {
        collections,
        addCollection,
        editCollection,
        removeCollection,
    } = useCollections();

    const [
        editingCollection,
        setEditingCollection,
    ] = useState(null);

    const [
        collectionToDelete,
        setCollectionToDelete,
    ] = useState(null);

    /*
    |--------------------------------------------------------------------------
    | Create / Update
    |--------------------------------------------------------------------------
    */

    const handleSubmit = ({
        name,
    }) => {
        if (editingCollection) {
            editCollection(
                editingCollection.id,
                name
            );

            setEditingCollection(
                null
            );

            return;
        }

        addCollection(name);
    };

    /*
    |--------------------------------------------------------------------------
    | Delete
    |--------------------------------------------------------------------------
    */

    const confirmDelete = () => {
        removeCollection(
            collectionToDelete.id
        );

        setCollectionToDelete(
            null
        );
    };

    return (
        <div className="page-container">
            <header className="page-header">
                <p className="eyebrow">
                    Merchandising groups
                </p>

                <h1>
                    Collections
                </h1>

                <p>
                    Create and rename collections. Deleting one automatically removes it from every product.
                </p>
            </header>

            <CollectionForm
                collections={
                    collections
                }
                initialData={
                    editingCollection
                }
                onSubmit={
                    handleSubmit
                }
                onCancel={() =>
                    setEditingCollection(
                        null
                    )
                }
            />

            <CollectionList
                collections={
                    collections
                }
                onEdit={
                    setEditingCollection
                }
                onDelete={
                    setCollectionToDelete
                }
            />

            {collectionToDelete && (
                <ConfirmDialog
                    title="Delete Collection"
                    message="This collection will be removed from all products."
                    onConfirm={
                        confirmDelete
                    }
                    onCancel={() =>
                        setCollectionToDelete(
                            null
                        )
                    }
                />
            )}
        </div>
    );
}
