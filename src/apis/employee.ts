

export const saveEmployeeApi = async (formData: object) => {
    const options: object = {
        method: 'POST',
        credentials: 'include',
        body: formData,
        cache: 'no-store'
    };

    const request = await fetch(`${import.meta.env.VITE_BASE_URL}/saveEmployee`, options);
    return request;
}

export const getEmployeeApi = async () => {
    const options: object = {
        method: 'GET',
        headers: {
            'Content-Type': 'application/json',
        },
        credentials: 'include',
        cache: 'no-store'
    };

    const request = await fetch(`${import.meta.env.VITE_BASE_URL}/getEmployee`, options);
    return request;
}

export const statusUpdateEmployeeApi = async (id: any, status: String) => {
    const options: object = {
        method: 'GET',
        headers: {
            'Content-Type': 'application/json',
        },
        credentials: 'include',
        cache: 'no-store'
    };

    const request = await fetch(`${import.meta.env.VITE_BASE_URL}/statusUpdateEmployee/${id}/${status}`, options);
    return request;
}

export const updateEmployeeApi = async (id: string | null, formData: object) => {
    const options: object = {
        method: 'POST',
        credentials: 'include',
        body: formData,
        cache: 'no-store'
    };

    const request = await fetch(`${import.meta.env.VITE_BASE_URL}/updateemployee/${id}`, options);
    return request;
}


export const deleteUserApi = async (id: any) => {
    const options: object = {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        credentials: 'include',
        cache: 'no-store'
    };

    const request = await fetch(`${import.meta.env.VITE_BASE_URL}/deleteUser/${id}`, options);
    return request;
}