
const loginApi = async (email: string, password: string) => {
    try {
        const bodydata = {
            email: email,
            password: password
        }

        const options: RequestInit = {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            credentials: 'include',
            body: JSON.stringify(bodydata),
            cache: 'no-store'
        };

        const request = await fetch(`${import.meta.env.VITE_BASE_URL}/login`, options);

        return request;
    } catch (error) {
        // Swal.fire({
        //     icon: "error",
        //     title: "Oops...",
        //     text: error.message
        // });
    }
}

const ForgetPasswordApi = async (email: string,) => {
    try {
        const bodydata = {
            email: email,

        }

        const options: RequestInit = {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            credentials: 'include',
            body: JSON.stringify(bodydata),
            cache: 'no-store'
        };

        const request = await fetch(`${import.meta.env.VITE_BASE_URL}/forgot-password`, options);

        return request;
    } catch (error) {

    }
}

const RestPasswordApi = async (email: string, password: string) => {
    try {
        const bodydata = {
            email: email,
            password: password
        }

        const options: RequestInit = {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            credentials: 'include',
            body: JSON.stringify(bodydata),
            cache: 'no-store'
        };

        const request = await fetch(`${import.meta.env.VITE_BASE_URL}/reset-password`, options);

        return request;
    } catch (error) {
        // Swal.fire({
        //     icon: "error",
        //     title: "Oops...",
        //     text: error.message
        // });
    }
}
const logoutUserApi = async () => {
    try {
        const options: RequestInit = {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
            },
            credentials: 'include',
            cache: 'no-store'
        };

        const response = await fetch(`${import.meta.env.VITE_BASE_URL}/logout`, options);
        return response
    } catch (error) {
        return error;
    }
}


const getLoggedIdUserApi = async () => {
    try {
        const options: RequestInit = {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
            },
            credentials: 'include',
            cache: 'no-store'
        };

        const response = await fetch(`${import.meta.env.VITE_BASE_URL}/getLoginUser`, options);
        return response;
    } catch (error: any) {

        // Swal.fire({
        //     icon: "error",
        //     title: "Oops...",
        //     text: error.message
        // });
    }
}

const getCustomerByPhoneApi = async (phone: String) => {
    const options: object = {
        method: 'GET',
        headers: {
            'Content-Type': 'application/json',
        },
        credentials: 'include',
        cache: 'no-store'
    };

    const request = await fetch(`${import.meta.env.VITE_BASE_URL}/getCustomerByPhone/${phone}`, options);
    return request;
}

const getNotificationByUserApi = async () => {
    const options: object = {
        method: 'GET',
        headers: {
            'Content-Type': 'application/json',
        },
        credentials: 'include',
        cache: 'no-store'
    };

    const request = await fetch(`${import.meta.env.VITE_BASE_URL}/getNotification`, options);
    return request;
}

const showNotificationApi = async () => {
    const options: object = {
        method: 'GET',
        headers: {
            'Content-Type': 'application/json',
        },
        credentials: 'include',
        cache: 'no-store'
    };

    const request = await fetch(`${import.meta.env.VITE_BASE_URL}/showNotification`, options);
    return request;
}

const updateNotificationSeenApi = async (formdata: any) => {
    const options: object = {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        credentials: 'include',
        body: JSON.stringify({ notifications: formdata }),
        cache: 'no-store'
    };

    const request = await fetch(`${import.meta.env.VITE_BASE_URL}/updateNotificationSeen`, options);
    return request;
}

export { loginApi, logoutUserApi, getLoggedIdUserApi, getCustomerByPhoneApi, getNotificationByUserApi, updateNotificationSeenApi, ForgetPasswordApi, RestPasswordApi, showNotificationApi }