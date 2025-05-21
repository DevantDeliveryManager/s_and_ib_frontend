import { useRef } from 'react';
import { Toast } from 'primereact/toast';

export default function ToastAlert() {
    const toast = useRef<Toast>(null);
    
    toast.current?.show({ severity: 'info', summary: 'Info', detail: 'Message Content' });

    return (
        <div className="card flex justify-content-center">
            <Toast ref={toast} />
        </div>
    );
}
