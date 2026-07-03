export function getRefData(inputRefs) {
    const data = {};

    for (const key in inputRefs) {
        data[key] = inputRefs[key].current.value;
    }

    return data;
}