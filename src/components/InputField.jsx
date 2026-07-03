export default function InputField({
    field,
    type,
    formData,
    handleChange,
    inputRefs,
    errors,
    showErrors,
}) {
    const isHtml = type === "html";
    const isState = type === "state";
    const isRef = type === "ref";
    const isAction = type === "action";

    return (
        <div>
            <label htmlFor={field.name}>
                {field.label}
            </label>

            <input
                id={field.name}
                name={field.name}
                type={field.type}
                value={isState ? formData[field.name] : undefined}
                onChange={isState ? handleChange : undefined}
                ref={isRef || isAction ? inputRefs[field.name] : null}
                required={isHtml}
                {...(isHtml ? field.htmlProps : {})}
            />

            {showErrors && errors[field.name] && (
                <p>{errors[field.name]}</p>
            )}
        </div>
    );
}