import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import { useToast } from '../../hooks/useToast';
import { useEffect, useState } from 'react';
import { Toast } from 'primereact/toast';
import { FaPenToSquare } from "react-icons/fa6";
 import { useDispatch, useSelector } from 'react-redux';
import { ConfirmDialog, confirmDialog } from 'primereact/confirmdialog';
import Loading from '../../components/Loading';
import { updateRejectReasonnApi, getRejectReasonionApi, saveRejectReasonApi, deleteLocationApi } from '../../apis/RejectReason';
import { saveRejectReason, getRejectReason, updateRejectReason } from '../../redux/slices/RejectReason';


const RejectReason = () => {
    const [loading, setLoading] = useState(false);
    const [id, setId] = useState(null);
    const [formData, setFormdata] = useState({ name: "", description: "" });
   
     
const { rejectreason, isFetchRejectReasonSlice } = useSelector((state: any) => state.RejectReasonSlice);
     const dispatch = useDispatch();
  const { toast, show } = useToast();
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
        if (!formData.description) {
            emptyFields.push("Description");
        }
        if (emptyFields.length > 0) {
            show("error", "Validation Failed", `Please fill in the required fields: ${emptyFields.join(", ")}`);
            return;
        }


        try {
            setLoading(true);
            const request: any = await saveRejectReasonApi(formData);
            const response = await request.json();
            if (request.status === 200) {
                show("success", "Done", response.message);
                    dispatch(saveRejectReason(response.saveData));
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
        if (!formData.description) {
            emptyFields.push("Description");
        }
        if (emptyFields.length > 0) {
            show("error", "Validation Failed", `Please fill in the required fields: ${emptyFields.join(", ")}`);
            return;
        }
        try {
            setLoading(true);
            const request: any = await updateRejectReasonnApi(id, formData);
            const response = await request.json();
            if (request.status === 200) {
                 dispatch(updateRejectReason(response.updateData));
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
    const getRejectReasonionHandle = async () => {
        try {
            setLoading(true);
            const request: any = await getRejectReasonionApi();
            const response = await request.json();

            if (request.status === 200) {
            dispatch(getRejectReason(response.getData));
            } else {
                show("info", "Sorry!", response.message);
            }
        } catch (error: any) {
            show("error", "Sorry!", error.message);
        } finally {
            setLoading(false);
        }
    }
    // @ts-ignore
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
                    const request: any = await deleteLocationApi(id);
                    const response = await request.json();
                    if (request.status === 200) {
                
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
            description: data.description,
             
        });
    }
   
    const handleCancle = () => {
        setId(null);
        setFormdata({
            name: "", description: ""
        });
    }

    useEffect(() => {
        if (isFetchRejectReasonSlice === false) {
            getRejectReasonionHandle();
            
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
                            Reject Reasons
                        </h3>
                        <nav aria-label="breadcrumb">
                            <ol className="breadcrumb">
                                <li className="breadcrumb-item"><a href="#">Dashboard</a></li>
                                <li className="breadcrumb-item active" aria-current="page"> Reject Reasons</li>
                            </ol>
                        </nav>
                    </div>
                    <div className="row">
                        <div className="col-md-4 grid-margin stretch-card">
                            <div className="card">
                                <div className="card-body">
                                    <h4 className="card-title">Save or Update  Reject Reasons</h4>
                                    <div className="forms-sample">
                                        <div className="form-group">
                                            <label htmlFor="exampleInputUsername1"> RejectReason Name</label>
                                            <input
                                                type="text"
                                                className="form-control"
                                                placeholder="Eg. name"
                                                name='name'
                                                value={formData?.name}
                                                onChange={handleChange}
                                            />
                                        </div>
                                        <div className="form-group">
                                            <label htmlFor="exampleInputUsername1">Description</label>
                                            <input
                                                type="text"
                                                className="form-control"
                                                placeholder="Eg. About this description"
                                                name='description'
                                                value={formData?.description}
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
                                    <h4 className="card-title">All Reject Reasons</h4>
                                    <DataTable value={rejectreason} paginator rows={5} rowsPerPageOptions={[5, 10, 25, 50]} tableStyle={{ minWidth: '20rem' }}>

                                        <Column field="name" header="Name" style={{ width: '20%' }}></Column>
                                        <Column field="description" header="Description" style={{ width: '20%' }}></Column>
                                        <Column header="Actions" style={{ width: '20%' }} body={(rowData: any) =>
                                            <>
                                                <FaPenToSquare style={{ fontSize: 20, cursor: "pointer", marginRight: "10px", color: "#392C70" }} onClick={() => handleEdit(rowData)} />
                                                {/* <FaRegTrashCan style={{ fontSize: 20, cursor: "pointer", marginRight: "10px", color: "red"}}   onClick={() => deleteRouteHandle(rowData._id)}/> */}
                                            </>
                                        }></Column>
                                         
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

export default RejectReason      