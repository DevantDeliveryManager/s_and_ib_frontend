
export const saveBasicSettingApi = async (formData: object) => {
    const options: object = {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        credentials: 'include',
        body: JSON.stringify(formData),
        cache: 'no-store'
    };

    const request = await fetch(`${import.meta.env.VITE_BASE_URL}/basicSetting`, options);
    return request;
}

export const getBasicSettingApi = async () => {
    const options: object = {
        method: 'GET',
        headers: {
            'Content-Type': 'application/json',
        },
        credentials: 'include',
        cache: 'no-store'
    };

    const request = await fetch(`${import.meta.env.VITE_BASE_URL}/getBasicSetting`, options);
    return request;
}