export default function Input({
    label,
    name,
    type = "text",
    value,
    placeholder = "",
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

            <input
                id={name}
                name={name}
                type={type}
                value={value}
                placeholder={placeholder}
                disabled={disabled}
                onChange={onChange}
                className={`form-input ${error ? "input-error" : ""
                    }`}
            />

            {error && (
                <p className="error-text">
                    {error}
                </p>
            )}
        </div>
    );
}