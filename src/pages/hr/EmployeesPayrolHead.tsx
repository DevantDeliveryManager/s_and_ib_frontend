import { ConfirmDialog } from "primereact/confirmdialog"
import { DataTable } from 'primereact/datatable';
import { Toast } from "primereact/toast"
import Loading from "../../components/Loading"
import { useEffect, useState } from "react"
import { useSelector, useDispatch } from 'react-redux'
import { Column } from 'primereact/column';
import { FaPenToSquare } from "react-icons/fa6";
import { useToast } from "../../hooks/useToast"
import { saveEmployeesPayrollHeadApi, getEmployeesPayrollHeadApi, updateEmployeesPayrollHeadApi } from "../../apis/hr/employeespayrollHead"
import { savePayrollHead, getPayrollHead, updatePayrollHead } from '../../redux/slices/HR/PayrollHeadSlice';

const EmployeesPayrollHead = () => {
    const { toast, show } = useToast();
    const [loading, setLoading] = useState(false);
    const [id, setId] = useState(null);
    const dispatch = useDispatch();
    const { payrollHeads, isFetchPayrollHead } = useSelector((state: any) => state.PayrollHeadSlice || {});
    const [formData, setFormData] = useState({
        type: "",
        head: ""
    });

    const handleChange = (e: any) => {
        const { name, value } = e.target;
        setFormData(pre => ({
            ...pre,
            [name]: value
        }));
    }

    const savePayrollHeadnHandle = async () => {
        try {
            const emptyFields = [];
            if (!formData.type) emptyFields.push("Type");
            if (!formData.head) emptyFields.push("Head");

            if (emptyFields.length > 0) {
                show("info", "Validation fail", `Please fill in the required fields: ${emptyFields.join(", ")}`);
                return;
            }
            setLoading(true);

            const request: any = await saveEmployeesPayrollHeadApi(formData);
            const response = await request.json();
            if (request.status === 200) {
                dispatch(savePayrollHead(response.saveData));
                show("success", "Done", response.message);
                setFormData({ type: "", head: "" });
            } else {
                show("info", "Sorry!", response.message);
            }
        } catch (error: any) {
            show("error", "Sorry!", error.message);
        } finally {
            setLoading(false);
        }
    }

    const updatePayrollHeadionHandle = async () => {
        try {
            const emptyFields = [];
            if (!formData.type) emptyFields.push("Type");
            if (!formData.head) emptyFields.push("Head");

            if (emptyFields.length > 0) {
                show("info", "Validation fail", `Please fill in the required fields: ${emptyFields.join(", ")}`);
                return;
            }
            setLoading(true);
            const request: any = await updateEmployeesPayrollHeadApi(id, formData);
            const response = await request.json();
            if (request.status === 200) {
                dispatch(updatePayrollHead(response.updatedData));
                show("success", "Updated", response.message);
                setId(null);
                setFormData({ type: "", head: "" });
            } else {
                show("info", "Sorry!", response.message);
            }
        } catch (error: any) {
            show("error", "Sorry!", error.message);
        } finally {
            setLoading(false);
        }
    }

    const getEmployeespayrollHead = async () => {
        try {
            setLoading(true);
            const request: any = await getEmployeesPayrollHeadApi();
            const response = await request.json();
            if (request.status === 200) {
                dispatch(getPayrollHead(response.data));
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
        setFormData({
            type: data.type || "",
            head: data.head || ""
        });
    }

    const handleCancle = () => {
        setId(null);
        setFormData({
            type: "", head: ""
        });
    }

    useEffect(() => {
        if (!isFetchPayrollHead) {
            getEmployeespayrollHead()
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
                            Payroll Head
                        </h3>
                        <nav aria-label="breadcrumb">
                            <ol className="breadcrumb">
                                <li className="breadcrumb-item"><a href="#">Dashboard</a></li>
                                <li className="breadcrumb-item active" aria-current="page">Payroll Head</li>
                            </ol>
                        </nav>
                    </div>
                    <div className="row">
                        <div className="col-md-4 grid-margin stretch-card">
                            <div className="card">
                                <div className="card-body">
                                    <h4 className="card-title">Save or Update Employees Payroll Head</h4>
                                    <div className="forms-sample">
                                        <div className="form-group">
                                            <label htmlFor="type">Type</label>
                                            <select
                                                className="form-control"
                                                name="type"
                                                value={formData.type}
                                                onChange={handleChange}
                                            >
                                                <option value="">Select Type</option>
                                                <option value="Earning Head">Earning Head</option>
                                                <option value="Deduction Head">Deduction Head</option>
                                            </select>
                                        </div>

                                        <div className="form-group">
                                            <label htmlFor="head">Head</label>
                                            <input
                                                type="text"
                                                className="form-control"
                                                placeholder="Eg. HR / PF"
                                                name="head"
                                                value={formData.head}
                                                onChange={handleChange}
                                            />
                                        </div>
                                        {
                                            id
                                                ? <button type="submit" className="btn btn-primary mr-2" onClick={updatePayrollHeadionHandle}>Update</button>
                                                : <button type="submit" className="btn btn-primary mr-2" onClick={savePayrollHeadnHandle}>Save</button>
                                        }
                                        <button className="btn btn-light" onClick={handleCancle}>Cancel</button>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-md-8 grid-margin stretch-card">
                            <div className="card">
                                <div className="card-body">
                                    <h4 className="card-title">All Payroll Heads</h4>
                                    <DataTable value={payrollHeads} paginator rows={5} rowsPerPageOptions={[5, 10, 25, 50]} tableStyle={{ minWidth: '20rem' }}>
                                        <Column
                                            header="Head"
                                            field="head"
                                            style={{ width: '30%' }}
                                        />
                                        <Column
                                            header="Type" field="type"
                                            style={{ width: '30%' }}
                                        />
                                        <Column
                                            header="Actions"
                                            style={{ width: '20%' }}
                                            body={(rowData) => rowData ? (
                                                <FaPenToSquare
                                                    style={{ fontSize: 20, cursor: "pointer", marginRight: "10px", color: "#392C70" }}
                                                    onClick={() => handleEdit(rowData)}
                                                />
                                            ) : null}
                                        />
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

export default EmployeesPayrollHead;
