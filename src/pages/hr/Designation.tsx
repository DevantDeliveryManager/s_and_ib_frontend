import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import { useToast } from '../../hooks/useToast';
import { useEffect, useState } from 'react';
import { Toast } from 'primereact/toast';
import { FaPenToSquare } from "react-icons/fa6";
import { useDispatch, useSelector } from 'react-redux';
import { ConfirmDialog } from 'primereact/confirmdialog';
import Loading from '../../components/Loading';
import { getDesignationApi, saveDesignationApi, updateDesignationApi } from '../../apis/designation';
import { getDesignation, saveDesignation, updateDesignation } from '../../redux/slices/DesignationSlice';


const Designation = () => {
    const [loading, setLoading] = useState(false);
    const [id, setId] = useState(null);
    const [formData, setFormdata] = useState({ name: "", description: "" });

    const { designations, isFetchDesignation } = useSelector((state: any) => state.DesignationSlice);

    const { toast, show } = useToast();
    const dispatch = useDispatch();

    const handleChange = (e: any) => {
        const { name, value, files } = e.target;
        setFormdata(pre => ({
            ...pre,
            [name]: files ? files[0] : value
        }))
    }

    const saveDesignationHandle = async () => {
        const emptyFields:any= [];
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
            const request: any = await saveDesignationApi(formData);
            const response = await request.json();
            if (request.status === 200) {
                dispatch(saveDesignation(response.saveData));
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
    const updateDesignationHandle = async () => {
        const emptyFields:any= [];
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
            const request: any = await updateDesignationApi(id, formData);
            const response = await request.json();
            if (request.status === 200) {
                dispatch(updateDesignation(response.updateData));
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
    const getDesignationHandle = async () => {
        try {
            setLoading(true);
            const request: any = await getDesignationApi();
            const response = await request.json();
 
            if (request.status === 200) {
                dispatch(getDesignation(response.getData));
            } else {
                show("info", "Sorry!", response.message);
            }
        } catch (error: any) {
            show("error", "Sorry!", error.message);
        } finally {
            setLoading(false);
        }
    }

    const handleEdit = (data: any) => {
        setId(data._id);
        setFormdata({
            name: data.name,
            description: data.description
        });
    }
    const handleCancle = () => {
        setId(null);
        setFormdata({
            name: "", description: ""
        });
    }

    useEffect(() => {
        if (isFetchDesignation === false) {
            getDesignationHandle();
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
                            Designation
                        </h3>
                        <nav aria-label="breadcrumb">
                            <ol className="breadcrumb">
                                <li className="breadcrumb-item"><a href="#">Dashboard</a></li>
                                <li className="breadcrumb-item active" aria-current="page">Designation</li>
                            </ol>
                        </nav>
                    </div>
                    <div className="row">
                        <div className="col-md-4 grid-margin stretch-card">
                            <div className="card">
                                <div className="card-body">
                                    <h4 className="card-title">Save or Update Designation</h4>
                                    <div className="forms-sample">
                                        <div className="form-group">
                                            <label htmlFor="exampleInputUsername1">Designation Name</label>
                                            <input
                                                type="text"
                                                className="form-control"
                                                placeholder="Eg. HR"
                                                name='name'
                                                value={formData.name}
                                                onChange={handleChange}
                                            />
                                        </div>
                                        <div className="form-group">
                                            <label htmlFor="exampleInputUsername1">Designation description</label>
                                            <input
                                                type="description"
                                                className="form-control"
                                                placeholder="Eg. About this description"
                                                name='description'
                                                value={formData.description}
                                                onChange={handleChange}
                                            />
                                        </div>
                                        {
                                            id ? <button type="submit" className="btn btn-primary mr-2" onClick={updateDesignationHandle}>Update</button> : <button type="submit" className="btn btn-primary mr-2" onClick={saveDesignationHandle}>Save</button>
                                        }
                                        <button className="btn btn-light" onClick={handleCancle}>Cancel</button>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-md-8 grid-margin stretch-card">
                            <div className="card">
                                <div className="card-body">
                                    <h4 className="card-title">All Designations</h4>
                                    <DataTable value={designations} paginator rows={5} rowsPerPageOptions={[5, 10, 25, 50]} tableStyle={{ minWidth: '20rem' }}>

                                        <Column field="name" header="Name" style={{ width: '20%' }}></Column>
                                        <Column field="description" header="description" style={{ width: '20%' }}></Column>
                                        <Column header="Actions" style={{ width: '20%' }} body={(rowData: any) =>
                                            <>
                                                <FaPenToSquare style={{ fontSize: 20, cursor: "pointer", marginRight: "10px", color: "#392C70" }} onClick={() => handleEdit(rowData)} />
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

export default Designation