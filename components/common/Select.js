export default function Select({
    label,
    name,
    value,
    options = [],
    placeholder = "Select an option",
    error = "",
    disabled = false,
    onChange,
}) {
    return (
        <div className="form-group">
            {label && (
                <label
                    htmlFor={name}
                    className="form-label"
                >
                    {label}
                </label>
            )}

            <select
                id={name}
                name={name}
                value={value}
                disabled={disabled}
                onChange={onChange}
                className={`form-select ${error ? "input-error" : ""
                    }`}
            >
                <option value="">
                    {placeholder}
                </option>

                {options.map((option) => (
                    <option
                        key={option.id}
                        value={option.id}
                    >
                        {option.name}
                    </option>
                ))}
            </select>

            {error && (
                <p className="error-text">
                    {error}
                </p>
            )}
        </div>
    );
}