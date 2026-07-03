import { useRef } from "react";

export default function useInputRefs() {
    return {
        name: useRef(null),
        email: useRef(null),
        password: useRef(null),
        confirmPassword: useRef(null),
    };
}