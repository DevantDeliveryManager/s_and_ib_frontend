import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { Dialog } from 'primereact/dialog';
import { Checkbox } from "primereact/checkbox";
import { useToast } from '../../hooks/useToast';
import { confirmDialog, ConfirmDialog } from 'primereact/confirmdialog';
import { Toast } from 'primereact/toast';
import Loading from '../../components/Loading';
import { Column } from 'primereact/column';
import { DataTable } from 'primereact/datatable';
import { getPermissionApi, getRoleApi, getRoleWisePermissionApi, saveRoleApi, saveRolePermissionApi } from '../../apis/access';
import { getRoles, saveRoles } from '../../redux/slices/RoleSlice';
import { getPermissions } from '../../redux/slices/PermissionSlice';
import { FaSliders } from 'react-icons/fa6';


const Role = () => {
    const [loading, setLoading] = useState(false);
    const [visible, setVisible] = useState(false);
    const [role, setRole] = useState<any>(null);
    const [selectedPermissions, setSelectedPermissions] = useState([]);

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
    const { roles, isFetchRole } = useSelector((store: any) => store.RoleSlice);
    const { toast, show } = useToast();
    const dispatch = useDispatch();

    const handleCancle = (e: any) => {
        e.preventDefault();
        setFormData({
            id: null,
            name: '',
            description: '',
        })
    }

    const onCategoryChange = (e: any) => {
        saveRolePermissionHandle(e.value._id)

        let _selectedPermissions: any = [...selectedPermissions];
        if (e.checked)
            _selectedPermissions.push(e.value);
        else
            _selectedPermissions = _selectedPermissions.filter((category: any) => category._id !== e.value._id);
        setSelectedPermissions(_selectedPermissions);
    };

    const showModal = async (role: any) => {
        setRole(role);
        setSelectedPermissions([]);

        const request = await getRoleWisePermissionApi(role._id);
        if (request.status === 200) {
            const response = await request.json();
            setSelectedPermissions(response.rolesAndPermission)
        } else {
            show("info", "Sorry!", "Something went wrong");
        }
        setVisible(true);
    }

    const saveRoleHandle = async (e: any) => {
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
                    const request: any = await saveRoleApi(formData);
                    const response = await request.json();
                    if (request.status === 200) {
                        dispatch(saveRoles(response.roles));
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

    const saveRolePermissionHandle = async (permissionId: String) => {
        const request = await saveRolePermissionApi({ role: role._id, permission: permissionId });
        if (request.status === 200) {
            const response = await request.json();
            show("success", "Done", response.message);
        } else {
            show("info", "Sorry!", "Something went wrong");
        }
    }

    const getRoleHandle = async () => {
        try {
            setLoading(true);
            const request: any = await getRoleApi();
            const response = await request.json();
            if (request.status === 200) {
                dispatch(getRoles(response.roles));
            } else {
                show("info", "Sorry!", response.message);
            }
        } catch (error: any) {
            show("error", "Sorry!", error.message);
        } finally {
            setLoading(false);
        }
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
        if (isFetchRole === false) {
            getRoleHandle();
        }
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
                            Roles
                        </h3>
                        <nav aria-label="breadcrumb">
                            <ol className="breadcrumb">
                                <li className="breadcrumb-item"><a href="#">Dashboard</a></li>
                                <li className="breadcrumb-item active" aria-current="page">Roles</li>
                            </ol>
                        </nav>
                    </div>
                    <div className="row">
                        <div className="col-md-6 grid-margin stretch-card">
                            <div className="card">
                                <div className="card-body">
                                    <h4 className="card-title">Save or Update Roles</h4>
                                    <div className="forms-sample">
                                        <div className="form-group">
                                            <label htmlFor="exampleInputUsername1">Roles Name</label>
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
                                            <label htmlFor="exampleInputUsername1">Roles Description</label>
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
                                            <button type="submit" className="btn btn-primary mr-2" onClick={saveRoleHandle}>Save</button>
                                        }
                                        <button className="btn btn-light" onClick={handleCancle}>Cancel</button>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-md-6 grid-margin stretch-card">
                            <div className="card">
                                <div className="card-body">
                                    <h4 className="card-title">All Roles</h4>
                                    <DataTable value={roles} paginator rows={5} rowsPerPageOptions={[5, 10, 25, 50]} tableStyle={{ minWidth: '20rem' }}>
                                        <Column field="name" header="Name" style={{ width: '20%' }}></Column>
                                        <Column field="description" header="Description" style={{ width: '20%' }}></Column>
                                        <Column header="Actions" style={{ width: '20%' }} body={(rowData: any) =>
                                            <>
                                                <FaSliders onClick={() => showModal(rowData)} style={{ fontSize: 20, cursor: "pointer", marginRight: "10px", color: "#392C70" }} />
                                            </>
                                        }></Column>
                                    </DataTable>
                                </div>
                            </div>
                        </div>
                    </div>
                </>
            }


            <Dialog header='Update Permissions for Role' visible={visible} onHide={() => { if (!visible) return; setVisible(false); }}
                style={{ width: '50vw' }} breakpoints={{ '960px': '75vw', '641px': '100vw' }} position='top' draggable={false}>
                <hr />
                <div className="flex flex-column gap-3" style={{ height: '50vh' }}>
                    <h4>{role?.name}</h4>
                    <hr />
                    {permissions.map((permission: any) => {
                        return (
                            <div key={permission._id} className="flex align-items-center">
                                <Checkbox inputId={permission._id} name="permission" value={permission} onChange={onCategoryChange} checked={selectedPermissions.some((item: any) => item._id === permission._id)} className='m-2' />
                                <label htmlFor={permission._id} className="m-2">
                                    {permission.name}
                                </label>
                            </div>
                        );
                    })}
                </div>

            </Dialog>
        </>
    )
}

export default Role