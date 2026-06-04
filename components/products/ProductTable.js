import Button from "../common/Button";
import EmptyState from "../common/EmptyState";

export default function ProductTable({
    products = [],
    collections = [],
    tags = [],
    onEdit,
    onDelete,
}) {
    if (!products.length) {
        return (
            <EmptyState
                title="No Products Found"
                description="Create your first product to get started."
            />
        );
    }

    const getCollectionNames = (
        collectionIds
    ) => {
        const names = collections
            .filter((collection) =>
                collectionIds.includes(
                    collection.id
                )
            )
            .map(
                (collection) =>
                    collection.name
            )
            .join(", ");

        return names || "Unassigned";
    };

    const getTagNames = (
        tagIds
    ) => {
        const names = tags
            .filter((tag) =>
                tagIds.includes(
                    tag.id
                )
            )
            .map((tag) => tag.name)
            .join(", ");

        return names || "No tags";
    };

    return (
        <div className="panel table-wrapper">
            <table className="product-table">
                <thead>
                    <tr>
                        <th>Name</th>

                        <th>Price</th>

                        <th>Collections</th>

                        <th>Tags</th>

                        <th>Actions</th>
                    </tr>
                </thead>

                <tbody>
                    {products.map(
                        (product) => (
                            <tr
                                key={
                                    product.id
                                }
                            >
                                <td>
                                    <strong>
                                        {
                                            product.name
                                        }
                                    </strong>
                                </td>

                                <td>
                                    {new Intl.NumberFormat(
                                        "en-US",
                                        {
                                            style: "currency",
                                            currency:
                                                "USD",
                                        }
                                    ).format(
                                        product.price
                                    )}
                                </td>

                                <td>
                                    {getCollectionNames(
                                        product.collectionIds
                                    )}
                                </td>

                                <td>
                                    {getTagNames(
                                        product.tagIds
                                    )}
                                </td>

                                <td>
                                    <div className="table-actions">
                                        <Button
                                            variant="secondary"
                                            onClick={() =>
                                                onEdit(
                                                    product
                                                )
                                            }
                                        >
                                            Edit
                                        </Button>

                                        <Button
                                            variant="danger"
                                            onClick={() =>
                                                onDelete(
                                                    product
                                                )
                                            }
                                        >
                                            Delete
                                        </Button>
                                    </div>
                                </td>
                            </tr>
                        )
                    )}
                </tbody>
            </table>
        </div>
    );
}
