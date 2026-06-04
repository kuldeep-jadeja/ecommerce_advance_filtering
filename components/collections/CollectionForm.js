import { useEffect, useState } from "react";

import Input from "../common/Input";
import Button from "../common/Button";

import {
    validateCollection,
} from "../../utils/validators";

export default function CollectionForm({
    collections = [],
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
            validateCollection(
                name,
                collections,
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
                        Collection manager
                    </p>

                    <h2>
                        {initialData
                            ? "Rename collection"
                            : "Create collection"}
                    </h2>
                </div>
            </div>

            <Input
                label="Collection Name"
                name="name"
                value={name}
                placeholder="e.g. Summer edit"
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
                    ? "Update Collection"
                    : "Create Collection"}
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
