import { confirmDialog, ConfirmDialog } from "primereact/confirmdialog"
import { Toast } from "primereact/toast"
import { useToast } from "../../hooks/useToast"
import { useEffect, useState } from "react"
import { useDispatch, useSelector } from "react-redux"
import { DataTable } from "primereact/datatable"
import { Column } from "primereact/column"
import { FaPenToSquare } from "react-icons/fa6"
import Loading from "../../components/Loading"
import useSearch from "../../hooks/useSearch"
import { getEmployeeApi } from "../../apis/employee"
import { getEmployee, updateEmployee } from "../../redux/slices/EmployeeSlice"
import { Dialog } from "primereact/dialog"
import { getAssignRoleApi, getRoleApi } from "../../apis/access"
import { getRoles } from "../../redux/slices/RoleSlice"


const AssignRoleAndPermission = () => {
    const [loading, setLoading] = useState(false);
    const [visible, setVisible] = useState(false);
    const [modalData, setModalData] = useState<any>(null);
    const [userRole, setUserRole] = useState('');

    const { roles, isFetchRole } = useSelector((store: any) => store.RoleSlice);
    const { employees, isFetchEmployee } = useSelector((state: any) => state.EmployeeSlice);

    const { query, setQuery, filteredData } = useSearch(employees, ["name", "userId", "store.name", "mobile", "email"]);
    const { toast, show } = useToast();
    const dispatch = useDispatch();


    const assignRoleHandle = async () => {
        confirmDialog({
            message: 'Do you want to update staus?',
            header: 'Delete Confirmation',
            icon: 'pi pi-info-circle',
            defaultFocus: 'reject',
            acceptClassName: 'p-button-danger',
            draggable: false,
            accept: async () => {
                try {
                    setLoading(true);
                    const request: any = await getAssignRoleApi(modalData?._id, userRole);
                    const response = await request.json();
                    if (request.status === 200) {
                        dispatch(updateEmployee(response.userData));
                        setVisible(false);
                        setUserRole('');
                        show("success", "Success!", response.message);
                    } else {
                        show("info", "Sorry!", response.message);
                    }
                } catch (error: any) {
                    show("error", "Sorry!", error.message);
                } finally {
                    setLoading(false);
                }
            }
        });
    }

    const getEmployeeHandle = async () => {
        try {
            setLoading(true);
            const request: any = await getEmployeeApi();
            const response = await request.json();
            if (request.status === 200) {
                dispatch(getEmployee(response.getData));
            } else {
                show("info", "Sorry!", response.message);
            }
        } catch (error: any) {
            show("error", "Sorry!", error.message);
        } finally {
            setLoading(false);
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

    useEffect(() => {
        setUserRole(modalData?.role?._id)
    }, [modalData])

    useEffect(() => {
        if (isFetchEmployee === false) {
            getEmployeeHandle();
        }

        if (isFetchRole === false) {
            getRoleHandle();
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
                            Employees
                        </h3>
                        <nav aria-label="breadcrumb">
                            <ol className="breadcrumb">
                                <li className="breadcrumb-item"><a href="#">Dashboard</a></li>
                                <li className="breadcrumb-item active" aria-current="page">Employees</li>
                            </ol>
                        </nav>
                    </div>
                    <div className="row">
                        <div className="col-12 grid-margin stretch-card">
                            <div className="card">
                                <div className="card-body">
                                    <div className="float-right">
                                        {/* <button className="btn btn-success mb-3" onClick={() => setIsFormOpen(true)}>Add Employee</button> */}
                                    </div>
                                    <h4 className="card-title">Employees List</h4>

                                    <div className="col-md-4 mb-3" style={{ justifySelf: "center" }}>
                                        <input
                                            type="text"
                                            className="form-control form-control-sm"
                                            placeholder="Search by Product Name or Category"
                                            value={query}
                                            onChange={(e) => setQuery(e.target.value)}
                                        />
                                    </div>

                                    <div className="col-md-12 grid-margin stretch-card">
                                        <div className="card">
                                            <div className="card-body">
                                                {/* <h4 className="card-title">Products</h4> */}
                                                <DataTable value={filteredData} paginator rows={5} rowsPerPageOptions={[5, 10, 25, 50]} tableStyle={{ minWidth: '20rem' }}>
                                                    <Column header="Photo" style={{ width: '20%' }}
                                                        body={(rowData) => <><img src={rowData?.photo} style={{ width: 80, height: 80 }} /></>}
                                                    ></Column>

                                                    <Column field="userId" header="Employee Id" style={{ width: '20%' }}></Column>

                                                    <Column field="role.name" header="Role" style={{ width: '20%' }}></Column>

                                                    <Column field="name" header="Name" style={{ width: '20%' }}></Column>

                                                    <Column field="mobile" header="Phone" style={{ width: '20%' }}></Column>

                                                    <Column field="email" header="Email" style={{ width: '20%' }}></Column>

                                                    <Column header="Status" style={{ width: '20%' }} body={(row) => (<>
                                                        {
                                                            <div className="btn-group">
                                                                {
                                                                    row.status == 'active' ? (<button type="button" className="btn btn-success">
                                                                        Active
                                                                    </button>) : row.status == 'inactive' ? (<button type="button" className="btn btn-danger">
                                                                        Inactive
                                                                    </button>) : 'N/A'
                                                                }
                                                            </div>
                                                        }
                                                    </>)}></Column>

                                                    <Column header="Actions" style={{ width: '20%' }} body={(rowData: any) =>
                                                        <>
                                                            <FaPenToSquare style={{ fontSize: 20, cursor: "pointer", marginRight: "10px", color: "#392C70" }} onClick={() => { setModalData(rowData); setVisible(true) }} />
                                                        </>
                                                    }></Column>

                                                </DataTable>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>


                    <Dialog header="Assign Role" visible={visible} onHide={() => { if (!visible) return; setVisible(false); }}
                        style={{ width: '30vw' }} breakpoints={{ '960px': '30vw', '641px': '30vw' }} position='top' draggable={false}>
                        <hr />
                        <div className="flex flex-column gap-3" style={{ height: '25vh' }}>
                            <h5>{modalData?.name}</h5>
                            <hr />

                            <div className="col-md-12">
                                <div className="form-group">
                                    <select className="form-control form-control-lg" id="exampleInputName1"
                                        value={userRole}
                                        onChange={(e) => setUserRole(e.target.value)}
                                    >
                                        <option value="">Select Payment Method</option>
                                        {
                                            roles.map((role: any, index: number) => (
                                                <option key={index} value={role._id}>{role.name}</option>
                                            ))
                                        }
                                    </select>
                                </div>
                            </div>

                            <button type="submit" className="btn btn-primary float-right mr-3" onClick={assignRoleHandle}>Save</button>

                        </div>

                    </Dialog>
                </>
            }
        </>
    )
}

export default AssignRoleAndPermission