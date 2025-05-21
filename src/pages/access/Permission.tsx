import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { ConfirmDialog, confirmDialog } from 'primereact/confirmdialog';
import { getPermissionApi, savePermissionApi } from '../../apis/access';
import { getPermissions, savePermissions } from '../../redux/slices/PermissionSlice';
import { useToast } from '../../hooks/useToast';
import { Toast } from 'primereact/toast';
import Loading from '../../components/Loading';
import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';


const Permission = () => {
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        id: null,
        name: '',
        description: '',
    });

    const handleChange = (e: any) => {
        const { name, value } = e.target;
        setFormData((prevData) => ({
            ...prevData,
            [name]: value,
        }));
    };

    const { permissions, isFetchPermission } = useSelector((store: any) => store.PermissionSlice);
    const dispatch = useDispatch();
    const { toast, show } = useToast();

    const handleCancle = (e: any) => {
        e.preventDefault();
        setFormData({
            id: null,
            name: '',
            description: '',
        })
    }

    const savePermissionHandle = async (e: any) => {
        e.preventDefault();
        confirmDialog({
            message: 'Are you sure you want to save?',
            header: 'Save Confirmation',
            icon: 'pi pi-info-circle',
            defaultFocus: 'reject',
            acceptClassName: 'p-button-success',
            draggable: false,
            accept: async () => {
                setLoading(true);
                try {
                    const request: any = await savePermissionApi(formData);
                    const response = await request.json();
                    if (request.status === 200) {
                        dispatch(savePermissions(response.permissions));
                        show("success", "Done", response.message);
                        setFormData({
                            id: null,
                            name: '',
                            description: '',
                        });
                    } else {
                        show("info", "Sorry!", response.message);
                    }
                } catch (error: any) {
                    show("error", "Sorry!", error.message);
                } finally {
                    setLoading(false);
                }
            }
        })
    }

    const getPermissionHandle = async () => {
        try {
            setLoading(true);
            const request: any = await getPermissionApi();
            const response = await request.json();
            if (request.status === 200) {
                dispatch(getPermissions(response.permissions));
            } else {
                show("info", "Sorry!", response.message);
            }
        } catch (error: any) {
            show("error", "Sorry!", error.message);
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        if (isFetchPermission === false) {
            getPermissionHandle();
        }
    }, [])


    return (
        <>
            <ConfirmDialog />
            <Toast ref={toast} />
            {
                loading ? <Loading /> : <>
                    <div className="page-header">
                        <h3 className="page-title">
                            Permissions
                        </h3>
                        <nav aria-label="breadcrumb">
                            <ol className="breadcrumb">
                                <li className="breadcrumb-item"><a href="#">Dashboard</a></li>
                                <li className="breadcrumb-item active" aria-current="page">Permissions</li>
                            </ol>
                        </nav>
                    </div>
                    <div className="row">
                        <div className="col-md-6 grid-margin stretch-card">
                            <div className="card">
                                <div className="card-body">
                                    <h4 className="card-title">Save or Update Permission</h4>
                                    <div className="forms-sample">
                                        <div className="form-group">
                                            <label htmlFor="exampleInputUsername1">Permissions Name</label>
                                            <input
                                                type="text"
                                                className="form-control"
                                                placeholder="Eg. CREATE EMPLOYEE"
                                                name='name'
                                                value={formData.name}
                                                onChange={handleChange}
                                            />
                                        </div>
                                        <div className="form-group">
                                            <label htmlFor="exampleInputUsername1">Permissions Description</label>
                                            <input
                                                type="text"
                                                className="form-control"
                                                placeholder="Eg. About Permissions"
                                                name='description'
                                                value={formData.description}
                                                onChange={handleChange}
                                            />
                                        </div>
                                        {
                                            <button type="submit" className="btn btn-primary mr-2" onClick={savePermissionHandle}>Save</button>
                                        }
                                        <button className="btn btn-light" onClick={handleCancle}>Cancel</button>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-md-6 grid-margin stretch-card">
                            <div className="card">
                                <div className="card-body">
                                    <h4 className="card-title">All Permissions</h4>
                                    <DataTable value={permissions} paginator rows={5} rowsPerPageOptions={[5, 10, 25, 50]} tableStyle={{ minWidth: '20rem' }}>
                                        <Column field="name" header="Name" style={{ width: '20%' }}></Column>
                                        <Column field="description" header="Description" style={{ width: '20%' }}></Column>
                                    </DataTable>
                                </div>
                            </div>
                        </div>
                    </div>
                </>
            }
        </>
    )
}

export default Permission