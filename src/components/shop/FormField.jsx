// Label, input, dan pesan error. Prop lain diteruskan ke input (termasuk register).
function FormField({
  as: Input = "input",
  name,
  label,
  error,
  className = "col-12",
  children,
  ...inputProps
}) {
  const baseClass = Input === "select" ? "form-select" : "form-control";
  const errorId = `${name}-error`;

  return (
    <div className={className}>
      <label htmlFor={name} className="form-label">
        {label}
      </label>
      <Input
        id={name}
        name={name}
        className={`${baseClass} ${error ? "is-invalid" : ""}`}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        {...inputProps}
      >
        {children}
      </Input>
      {error && (
        <div id={errorId} className="invalid-feedback">
          {error.message}
        </div>
      )}
    </div>
  );
}

export default FormField;
