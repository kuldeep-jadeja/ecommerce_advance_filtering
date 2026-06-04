import { useEffect, useState } from "react";

import Input from "../common/Input";
import Button from "../common/Button";

import {
    validateTag,
} from "../../utils/validators";

export default function TagForm({
    tags = [],
    initialData = null,
    onSubmit,
    onCancel,
}) {
    const [name, setName] =
        useState(
            initialData?.name || ""
        );

    const [errors, setErrors] =
        useState({});

    useEffect(() => {
        setName(initialData?.name || "");
        setErrors({});
    }, [initialData]);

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
            validateTag(
                name,
                tags,
                initialData?.id
            );

        if (!result.isValid) {
            setErrors(
                result.errors
            );

            return;
        }

        setErrors({});

        onSubmit({
            name,
        });

        /*
        Reset only for create mode
        */

        if (!initialData) {
            setName("");
        }
    };

    return (
        <form
            className="panel management-form"
            onSubmit={
                handleSubmit
            }
        >
            <div className="panel-heading">
                <div>
                    <p className="eyebrow">
                        Tag manager
                    </p>

                    <h2>
                        {initialData
                            ? "Rename tag"
                            : "Create tag"}
                    </h2>
                </div>
            </div>

            <Input
                label="Tag Name"
                name="name"
                value={name}
                placeholder="e.g. Bestseller"
                error={
                    errors.name
                }
                onChange={(
                    event
                ) =>
                    setName(
                        event.target
                            .value
                    )
                }
            />

            <Button
                type="submit"
            >
                {initialData
                    ? "Update Tag"
                    : "Create Tag"}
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
