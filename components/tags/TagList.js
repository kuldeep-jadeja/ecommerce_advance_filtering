import Button from "../common/Button";
import EmptyState from "../common/EmptyState";

export default function TagList({
    tags = [],
    onEdit,
    onDelete,
}) {
    if (!tags.length) {
        return (
            <EmptyState
                title="No Tags"
                description="Create your first tag."
            />
        );
    }

    return (
        <div className="tag-list">
            {tags.map((tag) => (
                <div
                    key={tag.id}
                    className="tag-item"
                >
                    <div className="tag-info">
                        <span className="tag-dot" />

                        <h4>{tag.name}</h4>
                    </div>

                    <div className="tag-actions">
                        <Button
                            variant="secondary"
                            onClick={() =>
                                onEdit(tag)
                            }
                        >
                            Edit
                        </Button>

                        <Button
                            variant="danger"
                            onClick={() =>
                                onDelete(tag)
                            }
                        >
                            Delete
                        </Button>
                    </div>
                </div>
            ))}
        </div>
    );
}
