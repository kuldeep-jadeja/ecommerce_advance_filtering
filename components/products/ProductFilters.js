import Select from "../common/Select";
import Button from "../common/Button";

export default function ProductFilters({
    collections = [],
    tags = [],
    filters,
    onFilterChange,
    onReset,
}) {
    const handleChange = (
        event
    ) => {
        const { name, value } =
            event.target;

        onFilterChange({
            ...filters,
            [name]: value,
        });
    };

    return (
        <div className="panel product-filters">
            <div className="panel-heading">
                <div>
                    <p className="eyebrow">
                        Advanced filtering
                    </p>

                    <h2>
                        Product list
                    </h2>
                </div>

                <Button
                    variant="secondary"
                    onClick={onReset}
                >
                    Reset
                </Button>
            </div>

            <div className="filter-grid">
                <Select
                    label="Collection"
                    name="collectionId"
                    value={
                        filters.collectionId
                    }
                    options={
                        collections
                    }
                    placeholder="All Collections"
                    onChange={
                        handleChange
                    }
                />
            </div>

            <div className="tag-filter-group">
                <span className="form-label">
                    Tags
                </span>

                <div className="tag-filter-row">
                    <button
                        type="button"
                        className={`filter-pill ${!filters.tagId
                            ? "active"
                            : ""
                            }`}
                        onClick={() =>
                            onFilterChange({
                                ...filters,
                                tagId: "",
                            })
                        }
                    >
                        All Tags
                    </button>

                    {tags.map((tag) => (
                        <button
                            type="button"
                            key={tag.id}
                            className={`filter-pill ${filters.tagId ===
                                tag.id
                                ? "active"
                                : ""
                                }`}
                            onClick={() =>
                                onFilterChange({
                                    ...filters,
                                    tagId:
                                        tag.id,
                                })
                            }
                        >
                            {tag.name}
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
}
