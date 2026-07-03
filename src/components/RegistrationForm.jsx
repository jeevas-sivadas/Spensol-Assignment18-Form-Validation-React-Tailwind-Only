import { useActionState, useState } from "react";
import InputField from "./InputField";
import { validate } from "../utils/validation";
import { fields } from "../data/fields";
import useInputRefs from "../hooks/useInputRefs";
import { getRefData } from "../utils/getRefData";
import { registerAction } from "../actions/action";

export default function RegistrationForm({ type }) {
    const isHtml = type === "html";
    const isState = type === "state";
    const isRef = type === "ref";
    const isAction = type === "action";

    const initialState = {
        success: false,
        errors: {},
    };

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
        confirmPassword: "",
    });

    const [errors, setErrors] = useState({});
    const [actionState, formAction, pending] =
        useActionState(registerAction, initialState);

    const inputRefs = useInputRefs();

    const showErrors = isState || isRef || isAction;

    const currentErrors = isAction ? actionState.errors : errors;

    function handleChange(event) {
        const { name, value } = event.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    }

    function submitForm(data) {
        const newErrors = validate(data);

        setErrors(newErrors);

        if (Object.keys(newErrors).length === 0) {
            alert("Registration Successful!");
        }
    }

    function handleSubmit(event) {
        event.preventDefault();
        submitForm(formData);
    }

    function handleRefSubmit(event) {
        event.preventDefault();
        submitForm(getRefData(inputRefs));
    }

    const submitHandler =
        isState ? handleSubmit :
        isRef ? handleRefSubmit :
        undefined;

    return (
        <>
            <p>Current validation: {type}</p>

            <form
                onSubmit={isState || isRef ? submitHandler : undefined}
                action={isAction ? formAction : undefined}
            >
                {fields.map((field) => (
                    <InputField
                        key={field.name}
                        field={field}
                        type={type}
                        formData={formData}
                        handleChange={handleChange}
                        inputRefs={inputRefs}
                        errors={currentErrors}
                        showErrors={showErrors}
                    />
                ))}

                <button type="submit" disabled={pending}>
                    {pending ? "Registering..." : "Register"}
                </button>

                {isAction && actionState.success && (
                    <p>✅ Registration Successful!</p>
                )}
            </form>
        </>
    );
}