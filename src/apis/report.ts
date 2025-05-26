
export const getLoginLogsReportApi = async (startDate: any, endDate: any) => {
    const options: object = {
        method: 'GET',
        headers: {
            'Content-Type': 'application/json',
        },
        credentials: 'include',
    };

    const request = await fetch(`${import.meta.env.VITE_BASE_URL}/getLoginLogsReport?startDate=${startDate}&endDate=${endDate}`, options);
    return request;
}