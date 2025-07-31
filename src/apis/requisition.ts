

export const saveRequisitionApi = async (formData: object) => {
    const options: object = {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        credentials: 'include',
        body: JSON.stringify(formData),
        cache: 'no-store'
    };

    const request = await fetch(`${import.meta.env.VITE_BASE_URL}/saveRequisition`, options);
    return request;
}

export const assignPartnerForRequisitionApi = async (id: String, formData: object) => {
    const options: object = {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        credentials: 'include',
        body: JSON.stringify(formData),
        cache: 'no-store'
    };

    const request = await fetch(`${import.meta.env.VITE_BASE_URL}/assignPartnerForRequisition/${id}`, options);
    return request;
}

export const updateRequisitionApproveStatusApi = async (formData: object) => {
    const options: object = {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        credentials: 'include',
        body: JSON.stringify(formData),
        cache: 'no-store'
    };


    const request = await fetch(`${import.meta.env.VITE_BASE_URL}/updateRequisitionApproveStatus`, options);
    return request;
}

export const getRequisitionApi = async () => {
    const options: object = {
        method: 'GET',
        headers: {
            'Content-Type': 'application/json',
        },
        credentials: 'include',
        cache: 'no-store'
    };

    const request = await fetch(`${import.meta.env.VITE_BASE_URL}/getRequisition`, options);
    return request;
}

export const getRequisitionByIdApi = async (id: any) => {
    const options: object = {
        method: 'GET',
        headers: {
            'Content-Type': 'application/json',
        },
        credentials: 'include',
        cache: 'no-store'
    };

    const request = await fetch(`${import.meta.env.VITE_BASE_URL}/getRequisitionById/${id}`, options);
    return request;
}

export const getRequisitionLogApi = async (id: any) => {
    const options: object = {
        method: 'GET',
        headers: {
            'Content-Type': 'application/json',
        },
        credentials: 'include',
        cache: 'no-store'
    };

    const request = await fetch(`${import.meta.env.VITE_BASE_URL}/getRequisitionLog/${id}`, options);
    return request;
}

export const getLiveLocationApi = async (id: any) => {
    const options: object = {
        method: 'GET',
        headers: {
            'Content-Type': 'application/json',
        },
        credentials: 'include',
        cache: 'no-store'
    };

    const request = await fetch(`${import.meta.env.VITE_BASE_URL}/getLiveLocation/${id}`, options);
    return request;
}

export const getLiveLocationAllApi = async () => {
    const options: object = {
        method: 'GET',
        headers: {
            'Content-Type': 'application/json',
        },
        credentials: 'include',
        cache: 'no-store'
    };

    const request = await fetch(`${import.meta.env.VITE_BASE_URL}/getLiveLocationAll`, options);
    return request;
}

export const printRequisitionApi = async (id: any) => {
    const options: object = {
        method: 'GET',
        headers: {
            'Content-Type': 'application/json',
        },
        credentials: 'include',
        cache: 'no-store'
    };

    const request = await fetch(`${import.meta.env.VITE_BASE_URL}/printRequisition/${id}`, options);
    return request;
}

export const cancelRequisitionApi = async (id: any) => {
    const options: object = {
        method: 'GET',
        headers: {
            'Content-Type': 'application/json',
        },
        credentials: 'include',
        cache: 'no-store'
    };

    const request = await fetch(`${import.meta.env.VITE_BASE_URL}/cancelRequisition/${id}`, options);
    return request;
}