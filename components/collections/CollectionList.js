import Button from "../common/Button";
import EmptyState from "../common/EmptyState";

export default function CollectionList({
    collections = [],
    onEdit,
    onDelete,
}) {
    if (!collections.length) {
        return (
            <EmptyState
                title="No Collections"
                description="Create your first collection."
            />
        );
    }

    return (
        <div className="collection-list">
            {collections.map(
                (collection) => (
                    <div
                        key={collection.id}
                        className="collection-item"
                    >
                        <div className="collection-info">
                            <span className="collection-mark" />

                            <h4>
                                {collection.name}
                            </h4>
                        </div>

                        <div className="collection-actions">
                            <Button
                                variant="secondary"
                                onClick={() =>
                                    onEdit(
                                        collection
                                    )
                                }
                            >
                                Edit
                            </Button>

                            <Button
                                variant="danger"
                                onClick={() =>
                                    onDelete(
                                        collection
                                    )
                                }
                            >
                                Delete
                            </Button>
                        </div>
                    </div>
                )
            )}
        </div>
    );
}
