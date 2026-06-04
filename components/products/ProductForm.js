import { useEffect, useState } from "react";

import Input from "../common/Input";
import Button from "../common/Button";
import MultiSelect from "../common/MultiSelect";

import {
    validateProduct,
} from "../../utils/validators";

export default function ProductForm({
    collections = [],
    tags = [],
    initialData = null,
    onSubmit,
    onCancel,
}) {
    const emptyForm = {
        name: "",
        price: "",
        collectionIds: [],
        tagIds: [],
    };

    const [form, setForm] =
        useState(emptyForm);

    const [errors, setErrors] =
        useState({});

    useEffect(() => {
        if (!initialData) {
            setForm(emptyForm);
            setErrors({});
            return;
        }

        setForm({
            name: initialData.name || "",
            price: initialData.price || "",
            collectionIds:
                initialData.collectionIds || [],
            tagIds: initialData.tagIds || [],
        });

        setErrors({});
    }, [initialData]);

    /*
    |--------------------------------------------------------------------------
    | Input Change
    |--------------------------------------------------------------------------
    */

    const handleChange = (
        event
    ) => {
        const { name, value } =
            event.target;

        setForm((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    /*
    |--------------------------------------------------------------------------
    | Submit
    |--------------------------------------------------------------------------
    */

    const handleSubmit = (
        event
    ) => {
        event.preventDefault();

        const result =
            validateProduct(form);

        if (!result.isValid) {
            setErrors(
                result.errors
            );

            return;
        }

        setErrors({});

        onSubmit(form);

        /*
        Reset only when creating
        */

        if (!initialData) {
            setForm(emptyForm);
        }
    };

    return (
        <form
            className="panel product-form"
            onSubmit={
                handleSubmit
            }
        >
            <div className="panel-heading">
                <div>
                    <p className="eyebrow">
                        Product workspace
                    </p>

                    <h2>
                        {initialData
                            ? "Edit product"
                            : "Create product"}
                    </h2>
                </div>
            </div>

            <div className="form-grid">
            <Input
                label="Product Name"
                name="name"
                value={form.name}
                placeholder="e.g. Linen overshirt"
                error={
                    errors.name
                }
                onChange={
                    handleChange
                }
            />

            <Input
                label="Price"
                name="price"
                type="number"
                value={form.price}
                placeholder="0.00"
                error={
                    errors.price
                }
                onChange={
                    handleChange
                }
            />
            </div>

            <MultiSelect
                label="Collections"
                options={
                    collections
                }
                selectedValues={
                    form.collectionIds
                }
                onChange={(
                    values
                ) =>
                    setForm(
                        (prev) => ({
                            ...prev,
                            collectionIds:
                                values,
                        })
                    )
                }
            />

            <MultiSelect
                label="Tags"
                options={tags}
                selectedValues={
                    form.tagIds
                }
                onChange={(
                    values
                ) =>
                    setForm(
                        (prev) => ({
                            ...prev,
                            tagIds:
                                values,
                        })
                    )
                }
            />

            <Button
                type="submit"
            >
                {initialData
                    ? "Update Product"
                    : "Create Product"}
            </Button>

            {initialData && (
                <Button
                    variant="secondary"
                    onClick={onCancel}
                    className="form-cancel"
                >
                    Cancel edit
                </Button>
            )}
        </form>
    );
}
