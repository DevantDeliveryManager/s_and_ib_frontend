// api/auditLog.ts
// api/auditLog.ts
export const getAuditLogApi = async () => {
    const response = await fetch(`${import.meta.env.VITE_BASE_URL}/getAuditLogs`, {
        method: 'GET',
        headers: {
            'Content-Type': 'application/json',
        },
        credentials: 'include',
        cache: 'no-store'
    });

    if (!response.ok) {
        throw new Error('Failed to fetch audit log');
    }

    const data = await response.json(); // ✅ Parse JSON
    return data; // This should be an array or access array inside like data.getData
};
