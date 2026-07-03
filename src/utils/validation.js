export function validate(data) {
    const newErrors = {};

    if (data.name.trim() === "") {
        newErrors.name = "Name is required.";
    } else if (data.name.length < 3) {
        newErrors.name = "Name must be at least 3 characters.";
    } else if (!/^[A-Za-z ]+$/.test(data.name)) {
        newErrors.name = "Name should contain only letters and spaces.";
    }

    if (data.email.trim() === "") {
        newErrors.email = "Email is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
        newErrors.email = "Please enter a valid email.";
    }

    if (data.password.trim() === "") {
        newErrors.password = "Password is required.";
    } else if (data.password.length < 8) {
        newErrors.password = "Password must be at least 8 characters.";
    } else if (
        !/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,20}$/.test(
            data.password
        )
    ) {
        newErrors.password =
            "Password must contain uppercase, lowercase, number and special character.";
    }

    if (data.confirmPassword.trim() === "") {
        newErrors.confirmPassword = "Confirm Password is required.";
    } else if (data.password !== data.confirmPassword) {
        newErrors.confirmPassword = "Passwords do not match.";
    }

    return newErrors;
}