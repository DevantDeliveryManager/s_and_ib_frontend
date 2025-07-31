
export const saveRoleApi = async (formData: object) => {
    const options: object = {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        credentials: 'include',
        body: JSON.stringify(formData),
        cache: 'no-store'
    };

    const request = await fetch(`${import.meta.env.VITE_BASE_URL}/save-roles`, options);
    return request;
}

export const getRoleApi = async () => {
    const options: object = {
        method: 'GET',
        headers: {
            'Content-Type': 'application/json',
        },
        credentials: 'include',
        cache: 'no-store'
    };

    const request = await fetch(`${import.meta.env.VITE_BASE_URL}/get-roles`, options);
    return request;
}

export const savePermissionApi = async (formData: object) => {
    const options: object = {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        credentials: 'include',
        body: JSON.stringify(formData),
        cache: 'no-store'
    };

    const request = await fetch(`${import.meta.env.VITE_BASE_URL}/save-permission`, options);
    return request;
}

export const getPermissionApi = async () => {
    const options: object = {
        method: 'GET',
        headers: {
            'Content-Type': 'application/json',
        },
        credentials: 'include',
        cache: 'no-store'
    };

    const request = await fetch(`${import.meta.env.VITE_BASE_URL}/get-permission`, options);
    return request;
}

export const getRoleWisePermissionApi = async (roleId: String) => {
    const options: object = {
        method: 'GET',
        headers: {
            'Content-Type': 'application/json',
        },
        credentials: 'include',
        cache: 'no-store'
    };

    const request = await fetch(`${import.meta.env.VITE_BASE_URL}/get-roles-permission/${roleId}`, options);
    return request;
}

export const saveRolePermissionApi = async (formData: object) => {
    const options: object = {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        credentials: 'include',
        body: JSON.stringify(formData),
        cache: 'no-store'
    };

    const request = await fetch(`${import.meta.env.VITE_BASE_URL}/save-roles-permission`, options);
    return request;
}

export const getAssignRoleApi = async (userId: String, roleId: String) => {
    const options: object = {
        method: 'GET',
        headers: {
            'Content-Type': 'application/json',
        },
        credentials: 'include',
        cache: 'no-store'
    };

    const request = await fetch(`${import.meta.env.VITE_BASE_URL}/assign-role/${userId}/${roleId}`, options);
    return request;
}