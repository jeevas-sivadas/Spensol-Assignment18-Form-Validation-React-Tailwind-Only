export const fields = [
    {
        name: "name",
        label: "Name",
        type: "text",
        htmlProps: {
            minLength: 3,
            maxLength: 30,
            pattern: "[A-Za-z ]+",
            title: "Name should contain only letters and spaces.",
        },
    },
    {
        name: "email",
        label: "E-Mail",
        type: "email",
        htmlProps: {},
    },
    {
        name: "password",
        label: "Password",
        type: "password",
        htmlProps: {
            minLength: 8,
            maxLength: 20,
            pattern:
                "^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d)(?=.*[@$!%*?&]).{8,20}$",
            title:
                "Password must contain 8-20 characters, one uppercase, one lowercase, one number and one special character.",
        },
    },
    {
        name: "confirmPassword",
        label: "Confirm Password",
        type: "password",
        htmlProps: {},
    },
];