

export const saveRequisitionApi = async (formData: object) => {
    const options: object = {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        credentials: 'include',
        body: JSON.stringify(formData),
    };

    const request = await fetch(`${import.meta.env.VITE_BASE_URL}/saveRequisition`, options);
    return request;
}