
const useDateFormat = () => {

    const formatDateTime = (isoString: string) => {
        const date = new Date(isoString);
        return date.toLocaleString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
            hour12: true
        });
    }

    const formatDatePlain = (isoString: string) => {
        const date = new Date(isoString);
        return date.toLocaleString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    }

    const formatDate = (isoString: string = Date()) => {
        const date = new Date(isoString);
        const today = new Date();
        const yesterday = new Date();

        yesterday.setDate(today.getDate() - 1);

        const formatDateOnly = (d: Date) => d.toISOString().split('T')[0];

        if (formatDateOnly(date) === formatDateOnly(today)) {
            return "Today";
        } else if (formatDateOnly(date) === formatDateOnly(yesterday)) {
            return "Yesterday";
        }

        return date.toLocaleString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    };

    const formatDateForDateField = (isoString: string) => {
        const date = new Date(isoString);
        return date.toISOString().split('T')[0]; // Extract YYYY-MM-DD
    };

    return { formatDateTime, formatDatePlain, formatDate, formatDateForDateField }
}

export default useDateFormat