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
import { getDesignationApi } from "../../apis/designation"
import { getDesignation } from "../../redux/slices/DesignationSlice"
import { getEmployeeApi, saveEmployeeApi, statusUpdateEmployeeApi, updateEmployeeApi } from "../../apis/employee"
import { getEmployee, saveEmployee, updateEmployee } from "../../redux/slices/EmployeeSlice"
import useDateFormat from "../../hooks/useDateFormat"
import { getLocationionApi } from '../../apis/location';
import { getLocation } from '../../redux/slices/Location';
const Admin = () => {
    const [loading, setLoading] = useState(false);
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        location: "",
        mobile: "",
        userType: "basicuser",
        designation: "",
        photo: "",
        password: ""
    });

    const [updateImage, setUpdateImage] = useState("");
    const [updateId, setUpdateId] = useState("");

    const { employees, isFetchEmployee } = useSelector((state: any) => state.EmployeeSlice);

    const { location, isFetchLocation } = useSelector((state: any) => state.LocationSlice);

    const { query, setQuery, filteredData } = useSearch(employees, ["name", "userId", "mobile", "email", "userType"]);
    const { formatDateForDateField } = useDateFormat();
    const { toast, show } = useToast();
    const dispatch = useDispatch();

    const handleChange = (e: any) => {
        const { name, value, files } = e.target;
        setFormData(pre => ({
            ...pre,
            [name]: files ? files[0] : value
        }))
    }

    const handleSave = async () => {
        confirmDialog({
            message: 'Are you sure you want to save?',
            header: 'Save Confirmation',
            icon: 'pi pi-info-circle',
            defaultFocus: 'reject',
            acceptClassName: 'p-button-success',
            draggable: false,
            accept: async () => {
                setLoading(true);
                const employeeForm = new FormData();
                employeeForm.append('name', formData.name);
                employeeForm.append('email', formData.email);
                employeeForm.append('mobile', formData.mobile);
                // employeeForm.append('designation', formData.designation);
                employeeForm.append('location', formData.location);
                employeeForm.append('userType', 'basicuser');
                employeeForm.append('photo', formData.photo);

                try {
                    const request: any = await saveEmployeeApi(employeeForm);
                    const response = await request.json();
                    if (request.status === 200) {
                        dispatch(saveEmployee(response.userData));
                        show("success", "Done", response.message);
                        setIsFormOpen(false);
                        setUpdateImage("");
                        setFormData({
                            name: "",
                            email: "",
                            mobile: "",
                            userType: "basicuser",
                            location: "",
                            designation: "",
                            photo: "",
                            password: ""
                        });
                    } else {
                        setFormData(pre => ({
                            ...pre,
                            photo: ""
                        }))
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

    const handleUpdate = async () => {
        confirmDialog({
            message: 'Are you sure you want to update?',
            header: 'Update Confirmation',
            icon: 'pi pi-info-circle',
            defaultFocus: 'reject',
            acceptClassName: 'p-button-success',
            draggable: false,
            accept: async () => {
                setLoading(true);
                const employeeForm = new FormData();
                employeeForm.append('name', formData.name);
                employeeForm.append('email', formData.email);
                employeeForm.append('mobile', formData.mobile);
                employeeForm.append('password', formData.password);
                employeeForm.append('designation', formData.designation);
                employeeForm.append('location', formData.location);
                employeeForm.append('userType', 'basicuser');
                employeeForm.append('photo', formData.photo);

                try {
                    const request: any = await updateEmployeeApi(updateId, employeeForm);
                    const response = await request.json();
                    if (request.status === 200) {
                        dispatch(updateEmployee(response.userData));
                        show("success", "Done", response.message);
                        setIsFormOpen(false);
                        setUpdateImage("");
                        setFormData({
                            name: "",
                            email: "",
                            mobile: "",
                            userType: "",
                            location: "",
                            designation: "",
                            photo: "",
                            password: ""
                        });
                    } else {
                        setFormData(pre => ({
                            ...pre,
                            photo: ""
                        }))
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
                    const request: any = await statusUpdateEmployeeApi(id, status);
                    const response = await request.json();
                    if (request.status === 200) {
                        dispatch(updateEmployee(response.userData));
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

    const getLocationHandle = async () => {
        try {
            setLoading(true);
            const request: any = await getLocationionApi();
            const response = await request.json();
            console.log('api response is ', response)
            if (request.status === 200) {
                dispatch(getLocation(response.getData));
            } else {
                show("info", "Sorry!", response.message);
            }
        } catch (error: any) {
            show("error", "Sorry!", error.message);
        } finally {
            setLoading(false);
        }
    }

    const handleUpdateClick = (data: any) => {
        confirmDialog({
            message: 'Are you sure you want to edit?',
            header: 'Edit Confirmation',
            icon: 'pi pi-info-circle',
            defaultFocus: 'reject',
            acceptClassName: 'p-button-success',
            draggable: false,
            accept: async () => {
                setIsFormOpen(true);
                setFormData({
                    name: data.name,
                    email: data.email,
                    location: data.location,
                    userType: data.userType,
                    mobile: data.mobile,
                    password: data.password,
                    designation: data.designation,
                    photo: ""
                });
                setUpdateImage(data.photo);
                setUpdateId(data._id);
            }
        })
    }

    // const getDesignationHandle = async () => {
    //     try {
    //         setLoading(true);
    //         const request: any = await getDesignationApi();
    //         const response = await request.json();
    //         if (request.status === 200) {
    //             dispatch(getDesignation(response.getData));
    //         } else {
    //             show("info", "Sorry!", response.message);
    //         }
    //     } catch (error: any) {
    //         show("error", "Sorry!", error.message);
    //     } finally {
    //         setLoading(false);
    //     }
    // }
    const handleCancle = () => {
        confirmDialog({
            message: 'Are you sure? Any unsaved changes will be lost.',
            header: 'Cancel Confirmation',
            icon: 'pi pi-info-circle',
            defaultFocus: 'reject',
            acceptClassName: 'p-button-info',
            draggable: false,
            accept: async () => {
                setIsFormOpen(false);
                setUpdateImage("");
                setFormData({
                    name: "",
                    email: "",
                    mobile: "",
                    userType: "basicuser",
                    location: "",
                    designation: "",
                    photo: "",
                    password: ""
                });
            }
        });
    };




    useEffect(() => {
        if (isFetchLocation === false) {
            getLocationHandle();
        }
        if (isFetchEmployee === false) {
            getEmployeeHandle();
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
                                {
                                    isFormOpen ? (
                                        <div className="card-body">
                                            <div className="float-right">
                                                <button className="btn btn-primary" onClick={() => setIsFormOpen(false)}>Show Employees</button>
                                            </div>
                                            <h4 className="card-title">Save or Update Employee</h4>
                                            {/* <p className="card-description">Basic form elements</p> */}
                                            <div className="forms-sample">
                                                <div className="row">
                                                    <div className="col-md-6">
                                                        <div className="form-group">
                                                            <label htmlFor="exampleInputName1">Full Name</label>
                                                            <input
                                                                type="text"
                                                                className="form-control"
                                                                id="exampleInputName1"
                                                                placeholder="Eg, Jhon Dou"
                                                                name="name"
                                                                value={formData?.name}
                                                                onChange={handleChange}
                                                            />
                                                            {!formData?.name?.trim() && (
                                                                <small className="text-danger"><strong>Name is required.</strong></small>
                                                            )}
                                                        </div>
                                                    </div>
                                                    <div className="col-md-6">
                                                        <div className="form-group">
                                                            <label htmlFor="exampleInputName1">Password</label>
                                                            <input
                                                                type="text"
                                                                className="form-control"
                                                                id="exampleInputName1"
                                                                placeholder="Eg, ABC!@#"
                                                                name="password"
                                                                value={formData?.password}
                                                                onChange={handleChange}
                                                            />
                                                            {!formData?.password?.trim() ? (
                                                                <small className="text-danger"><strong>Password is required.</strong></small>
                                                            ) : formData.password.length < 6 ? (
                                                                <small className="text-danger"><strong>Password must be at least 6 characters.</strong></small>
                                                            ) : null}

                                                        </div>
                                                    </div>
                                                    {/* <div className="col-md-6">
                                                        <div className="form-group">
                                                            <label htmlFor="exampleFormControlSelect1">Designation</label>
                                                            <select className="form-control form-control-lg" id="exampleFormControlSelect1"
                                                                name="designation"
                                                                value={formData.designation}
                                                                onChange={handleChange}
                                                            >
                                                                <option value="">Select designation</option>
                                                                {
                                                                    designations.map((x: any) => (
                                                                        <option value={x._id} key={x._id}>{x.name}</option>
                                                                    ))
                                                                }
                                                            </select>
                                                        </div>
                                                    </div> */}
                                                    <div className="col-md-6">
                                                        <div className="form-group">
                                                            <label htmlFor="locationSelect">Location</label>
                                                            <select
                                                                className="form-control"
                                                                id="locationSelect"
                                                                name="location"
                                                                value={formData?.location || ""}
                                                                onChange={handleChange}
                                                            >
                                                                <option value="">-- Select Location --</option>
                                                                {location.map((loc: { name: any }, index: any) => (
                                                                    <option key={index} value={loc.name}>
                                                                        {loc.name}
                                                                    </option>
                                                                ))}
                                                            </select>
                                                            {!formData?.location?.trim() && (
                                                                <small className="text-danger">
                                                                    <strong>Location is required.</strong>
                                                                </small>
                                                            )}
                                                        </div>
                                                    </div>

                                                    <div className="col-md-6">
                                                        <div className="form-group">
                                                            <label htmlFor="exampleInputEmail3">Email</label>
                                                            <input
                                                                type="email"
                                                                className="form-control"
                                                                id="exampleInputEmail3"
                                                                placeholder="Eg, jhondou@email.com"
                                                                name="email"
                                                                value={formData?.email}
                                                                onChange={handleChange}
                                                            />
                                                            {!formData?.email?.trim() ? (
                                                                <small className="text-danger"><strong>Email is required.</strong></small>
                                                            ) : !/\S+@\S+\.\S+/.test(formData.email) && (
                                                                <small className="text-danger"><strong>Email format is invalid.</strong></small>
                                                            )}
                                                        </div>
                                                    </div>
                                                    <div className="col-md-6">
                                                        <div className="form-group">
                                                            <label htmlFor="exampleInputEmail3">Mobile</label>
                                                            <input
                                                                type="number"
                                                                className="form-control"
                                                                id="exampleInputEmail3"
                                                                placeholder="Eg, 9898989898"
                                                                name="mobile"
                                                                value={formData?.mobile}
                                                                onChange={handleChange}
                                                            />
                                                            {!formData?.mobile?.trim() ? (
                                                                <small className="text-danger"><strong>Mobile is required.</strong></small>
                                                            ) : !/^\d{10}$/.test(formData.mobile) ? (
                                                                <small className="text-danger"><strong>Mobile must be a 10-digit number.</strong></small>
                                                            ) : null}

                                                        </div>
                                                    </div>
                                                    {/* <div className="col-md-6">
                                                        <div className="form-group">
                                                            <label htmlFor="exampleInputName1">Joining Date</label>
                                                            <input
                                                                type="date"
                                                                className="form-control"
                                                                id="exampleInputName1"
                                                                name="joiningDate"
                                                                value={formData.joiningDate}
                                                                onChange={handleChange}
                                                            />
                                                        </div>
                                                    </div>
                                                    <div className="col-md-6">
                                                        <div className="form-group">
                                                            <label htmlFor="exampleInputName1">Date of Birth</label>
                                                            <input
                                                                type="date"
                                                                className="form-control"
                                                                id="exampleInputName1"
                                                                name="dob"
                                                                value={formData.dob}
                                                                onChange={handleChange}
                                                            />
                                                        </div>
                                                    </div> */}
                                                </div>

                                                <div className="form-group">
                                                    <label>Upload Photo</label>
                                                    <input type="file" name="img[]" className="file-upload-default" />
                                                    <div className="input-group col-xs-12">
                                                        <input
                                                            type="file"
                                                            className="form-control file-upload-info"
                                                            placeholder="Upload Photo"
                                                            defaultValue={formData.photo}
                                                            name="photo"
                                                            onChange={handleChange}
                                                        />
                                                        {
                                                            updateImage ? (<img src={updateImage} alt="" width={100} height={100} />) : ''
                                                        }
                                                    </div>
                                                </div>

                                                {
                                                    updateId ? (<button type="submit" className="btn btn-info mr-2" onClick={handleUpdate}>
                                                        Update
                                                    </button>) : (<button type="submit" className="btn btn-primary mr-2" onClick={handleSave}>
                                                        Save
                                                    </button>)
                                                }

                                                <button className="btn btn-light" onClick={handleCancle}>Cancel</button>
                                            </div>
                                        </div>) : (<>
                                            <div className="card-body">
                                                <div className="float-right">
                                                    <button className="btn btn-success mb-3" onClick={() => setIsFormOpen(true)}>Add Employee</button>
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
                                                                                row.status == 'active' ? (<button type="button" className="btn btn-success" onClick={() => statusUpdateEmployeeHandle(row._id, 'inactive')}>
                                                                                    Active
                                                                                </button>) : row.status == 'inactive' ? (<button type="button" className="btn btn-danger" onClick={() => statusUpdateEmployeeHandle(row._id, 'active')}>
                                                                                    Inactive
                                                                                </button>) : 'N/A'
                                                                            }
                                                                        </div>
                                                                    }
                                                                </>)}></Column>

                                                                <Column header="Actions" style={{ width: '20%' }} body={(rowData: any) =>
                                                                    <>
                                                                        <FaPenToSquare style={{ fontSize: 20, cursor: "pointer", marginRight: "10px", color: "#392C70" }} onClick={() => handleUpdateClick(rowData)} />
                                                                    </>
                                                                }></Column>
                                                            </DataTable>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </>
                                    )
                                }
                            </div>
                        </div>
                    </div>
                </>
            }
        </>
    )
}

export default Admin