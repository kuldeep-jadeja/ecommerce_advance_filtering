export default function MultiSelect({
    label,
    options = [],
    selectedValues = [],
    onChange,
    error = "",
}) {
    const handleToggle = (value) => {
        const isSelected =
            selectedValues.includes(value);

        let updatedValues = [];

        if (isSelected) {
            updatedValues =
                selectedValues.filter(
                    (item) => item !== value
                );
        } else {
            updatedValues = [
                ...selectedValues,
                value,
            ];
        }

        onChange(updatedValues);
    };

    return (
        <div className="form-group">
            {label && (
                <label className="form-label">
                    {label}
                </label>
            )}

            <div className="multi-select">
                {!options.length && (
                    <p className="muted-note">
                        Nothing available yet.
                    </p>
                )}

                {options.map((option) => (
                    <label
                        key={option.id}
                        className="checkbox-item"
                    >
                        <input
                            type="checkbox"
                            checked={selectedValues.includes(
                                option.id
                            )}
                            onChange={() =>
                                handleToggle(
                                    option.id
                                )
                            }
                        />

                        <span>
                            {option.name}
                        </span>
                    </label>
                ))}
            </div>

            {error && (
                <p className="error-text">
                    {error}
                </p>
            )}
        </div>
    );
}
