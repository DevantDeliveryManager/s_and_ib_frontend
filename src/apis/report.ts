
export const getLoginLogsReportApi = async (startDate: any, endDate: any) => {
    const options: object = {
        method: 'GET',
        headers: {
            'Content-Type': 'application/json',
        },
        credentials: 'include',
        cache: 'no-store'
    };

    const request = await fetch(`${import.meta.env.VITE_BASE_URL}/getLoginLogsReport?startDate=${startDate}&endDate=${endDate}`, options);
    return request;
}

export const getRequisitionLogsReportApi = async (startDate: any, endDate: any) => {
    const options: object = {
        method: 'GET',
        headers: {
            'Content-Type': 'application/json',
        },
        credentials: 'include',
        cache: 'no-store'
    };

    const request = await fetch(`${import.meta.env.VITE_BASE_URL}/getRequisitionLogsReport?startDate=${startDate}&endDate=${endDate}`, options);
    return request;
}

export const getActiveLogsReportApi = async (startDate: any, endDate: any) => {
    const options: object = {
        method: 'GET',
        headers: {
            'Content-Type': 'application/json',
        },
        credentials: 'include',
        cache: 'no-store'
    };

    const request = await fetch(`${import.meta.env.VITE_BASE_URL}/getactivelogsreport?startDate=${startDate}&endDate=${endDate}`, options);
    return request;
}

export const getMISReportApi = async (startDate: any, endDate: any) => {
    const options: object = {
        method: 'GET',
        headers: {
            'Content-Type': 'application/json',
        },
        credentials: 'include',
        cache: 'no-store'
    };

    const request = await fetch(`${import.meta.env.VITE_BASE_URL}/getMISReport?startDate=${startDate}&endDate=${endDate}`, options);
    return request;
}