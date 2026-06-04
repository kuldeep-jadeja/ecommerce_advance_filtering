import Button from "./Button";

export default function ConfirmDialog({
    title = "Confirm Action",
    message,
    onConfirm,
    onCancel,
}) {
    return (
        <div className="confirm-dialog">
            <h3>{title}</h3>

            <p>{message}</p>

            <div className="dialog-actions">
                <Button
                    variant="secondary"
                    onClick={onCancel}
                >
                    Cancel
                </Button>

                <Button
                    variant="danger"
                    onClick={onConfirm}
                >
                    Confirm
                </Button>
            </div>
        </div>
    );
}