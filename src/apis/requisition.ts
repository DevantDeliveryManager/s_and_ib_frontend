

export const saveRequisitionApi = async (formData: object) => {
    const options: object = {
        method: 'POST',
        credentials: 'include',
        body: formData,
    };

    const request = await fetch(`${import.meta.env.VITE_BASE_URL}/saveRequisition`, options);
    return request;
}