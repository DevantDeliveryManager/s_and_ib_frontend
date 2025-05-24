import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import { useToast } from '../../hooks/useToast';
import { useEffect, useState } from 'react';
import { Toast } from 'primereact/toast';
import { FaPenToSquare, FaRegTrashCan } from "react-icons/fa6";
import { useDispatch, useSelector } from 'react-redux';
import { ConfirmDialog, confirmDialog } from 'primereact/confirmdialog';
import Loading from '../../components/Loading';
import { saveRouteApi, getRouteApi, updateRouteApi,deleteRouteApi ,statusupdatedRouteApi} from '../../apis/route';
import { saveRoute, getRoute, updateRoute ,deleteRoute} from '../../redux/slices/RouteSlice';


const Route = () => {
    const [loading, setLoading] = useState(false);
    const [id, setId] = useState(null);
    const [formData, setFormdata] = useState({ name: "", routeNo: "", address: "", });

    const { route, isFetchRoute } = useSelector((state: any) => state.RouteSlice);

    const { toast, show } = useToast();
    const dispatch = useDispatch();

    const handleChange = (e: any) => {
        const { name, value, files } = e.target;
        setFormdata(pre => ({
            ...pre,
            [name]: files ? files[0] : value
        }))
    }

    const saveRouteHandle = async () => {
        const emptyFields: any = [];
        if (!formData.name) emptyFields.push("Name");
        if (!formData.address) {
            emptyFields.push("Address");
        }
        if (emptyFields.length > 0) {
            show("error", "Validation Failed", `Please fill in the required fields: ${emptyFields.join(", ")}`);
            return;
        }


        try {
            setLoading(true);
            const request: any = await saveRouteApi(formData);
            const response = await request.json();
            if (request.status === 200) {
                dispatch(saveRoute(response.saveData));
                show("success", "Done", response.message);
                handleCancle();
            } else {
                show("info", "Sorry!", response.message);
            }
        } catch (error: any) {
            show("error", "Sorry!", error.message);
        } finally {
            setLoading(false);
        }
    }
    const updateRouteHandle = async () => {
        const emptyFields: any = [];
        if (!formData.name) emptyFields.push("Name");
        if (!formData.address) {
            emptyFields.push("Address");
        }
        if (emptyFields.length > 0) {
            show("error", "Validation Failed", `Please fill in the required fields: ${emptyFields.join(", ")}`);
            return;
        }
        try {
            setLoading(true);
            const request: any = await updateRouteApi(id, formData);
            const response = await request.json();
            if (request.status === 200) {
                dispatch(updateRoute(response.updateData));
                show("success", "Done", response.message);
                handleCancle();
            } else {
                show("info", "Sorry!", response.message);
            }
        } catch (error: any) {
            show("error", "Sorry!", error.message);
        } finally {
            setLoading(false);
        }
    }
    const getRouteionHandle = async () => {
        try {
            setLoading(true);
            const request: any = await getRouteApi();
            const response = await request.json();

            if (request.status === 200) {
                dispatch(getRoute(response.getData));
            } else {
                show("info", "Sorry!", response.message);
            }
        } catch (error: any) {
            show("error", "Sorry!", error.message);
        } finally {
            setLoading(false);
        }
    }
const deleteRouteHandle = async (id: any) => {
        confirmDialog({
            message: 'Do you want to delete this record?',
            header: 'Delete Confirmation',
            icon: 'pi pi-info-circle',
            defaultFocus: 'reject',
            acceptClassName: 'p-button-danger',
            accept: async () => {
                setLoading(true);
                try {
                    const request: any = await deleteRouteApi(id);
                    const response = await request.json();
                    if (request.status === 200) {
                        dispatch(deleteRoute({ _id: id }));
                        show("success", "Done", response.message);
                    } else {
                        show("info", "Sorry!", response.message);
                    }
                } catch (error: any) {
                    show("error", "Sorry!", error.message);
                } finally {
                    setLoading(false);
                }
            },
        });
    }
    const handleEdit = (data: any) => {
        setId(data._id);
        setFormdata({
            name: data.name,
            routeNo: data.routeNo,
            address: data.address,
        });
    }
       const statusUpdateEmployeeHandle = async (id: string, status: String) => {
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
                            const request: any = await statusupdatedRouteApi(id, status);
                            const response = await request.json();
                            if (request.status === 200) {
                                dispatch(updateRoute(response.routeData));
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
    const handleCancle = () => {
        setId(null);
        setFormdata({
            name: "", routeNo: "", address: ""
        });
    }

    useEffect(() => {
        if (isFetchRoute === false) {
            getRouteionHandle();
        }
    }, []);


    return (
        <>
            <ConfirmDialog />
            <Toast ref={toast} />
            {
                loading ? <Loading /> : <>
                    <div className="page-header">
                        <h3 className="page-title">
                            Route
                        </h3>
                        <nav aria-label="breadcrumb">
                            <ol className="breadcrumb">
                                <li className="breadcrumb-item"><a href="#">Dashboard</a></li>
                                <li className="breadcrumb-item active" aria-current="page">Route</li>
                            </ol>
                        </nav>
                    </div>
                    <div className="row">
                        <div className="col-md-4 grid-margin stretch-card">
                            <div className="card">
                                <div className="card-body">
                                    <h4 className="card-title">Save or Update Route</h4>
                                    <div className="forms-sample">
                                        <div className="form-group">
                                            <label htmlFor="exampleInputUsername1">Route Name</label>
                                            <input
                                                type="text"
                                                className="form-control"
                                                placeholder="Eg. HR"
                                                name='name'
                                                value={formData?.name}
                                                onChange={handleChange}
                                            />
                                        </div>
                                        <div className="form-group">
                                            <label htmlFor="exampleInputUsername1">Route No.</label>
                                            <input
                                                type="text"
                                                className="form-control"
                                                placeholder="Eg. About this routeNo"
                                                name='routeNo'
                                                value={formData?.routeNo}
                                                onChange={handleChange}
                                            />
                                        </div>
                                        <div className="form-group">
                                            <label htmlFor="exampleInputUsername1">Address</label>
                                            <input
                                                type="address"
                                                className="form-control"
                                                placeholder="Eg. About this Address"
                                                name='address'
                                                value={formData?.address}
                                                onChange={handleChange}
                                            />
                                        </div>
                                        {
                                            id ? <button type="submit" className="btn btn-primary mr-2" onClick={updateRouteHandle}>Update</button> : <button type="submit" className="btn btn-primary mr-2" onClick={saveRouteHandle}>Save</button>
                                        }
                                        <button className="btn btn-light" onClick={handleCancle}>Cancel</button>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-md-8 grid-margin stretch-card">
                            <div className="card">
                                <div className="card-body">
                                    <h4 className="card-title">All Route</h4>
                                    <DataTable value={route} paginator rows={5} rowsPerPageOptions={[5, 10, 25, 50]} tableStyle={{ minWidth: '20rem' }}>

                                        <Column field="name" header="Name" style={{ width: '20%' }}></Column>
                                        <Column field="routeNo" header="Route No." style={{ width: '20%' }}></Column>
                                        <Column field="address" header="Address" style={{ width: '20%' }}></Column>
                                        <Column header="Actions" style={{ width: '20%' }} body={(rowData: any) =>
                                            <>
                                                <FaPenToSquare style={{ fontSize: 20, cursor: "pointer", marginRight: "10px", color: "#392C70" }} onClick={() => handleEdit(rowData)} />
                                                 {/* <FaRegTrashCan style={{ fontSize: 20, cursor: "pointer", marginRight: "10px", color: "red"}}   onClick={() => deleteRouteHandle(rowData._id)}/> */}
                                            </>
                                        }></Column>
                                        <Column header="Status" style={{ width: '20%' }} body={(row) => (<>
                                                                    {
                                                                        <div className="btn-group">
                                                                            {
                                                                                row.status == 'active' ? (<button type="button" className="btn btn-success" onClick={() => statusUpdateEmployeeHandle(row._id, 'inactive')}>
                                                                                    Active
                                                                                </button>) : row.status == 'inactive' ? (<button type="button" className="btn btn-danger" onClick={() => statusUpdateEmployeeHandle(row._id, 'active')}>
                                                                                    Inactive
                                                                                </button>) : 'N/A'
                                                                            }
                                                                        </div>
                                                                    }
                                         </>)}></Column>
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

export default Route      