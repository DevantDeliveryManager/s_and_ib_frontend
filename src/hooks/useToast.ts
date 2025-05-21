import { useRef } from 'react';
import { Toast } from 'primereact/toast';

export const useToast = () => {
    const toast = useRef<Toast>(null);

    const show = (severity: any, summary: string, detail: string) => {
        toast.current?.show({ severity, summary, detail });
    };

    return { toast, show };
};
