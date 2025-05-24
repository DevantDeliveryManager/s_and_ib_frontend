import { confirmDialog, ConfirmDialog } from "primereact/confirmdialog"
import { Toast } from "primereact/toast"
import { useToast } from "../../hooks/useToast"
import { useEffect, useState } from "react"
import { useDispatch, useSelector } from "react-redux"
import { DataTable } from "primereact/datatable"
import { Column } from "primereact/column"
import { FaPenToSquare, FaRegTrashCan } from "react-icons/fa6";
import Loading from "../../components/Loading"
import useSearch from "../../hooks/useSearch"
import { getEmployeeApi, saveEmployeeApi, statusUpdateEmployeeApi, updateEmployeeApi,deleteUserApi } from "../../apis/employee"
import { getEmployee, saveEmployee, updateEmployee ,deleteEmployee} from "../../redux/slices/EmployeeSlice"
import { getLocationionApi } from '../../apis/location';
import { getLocation } from '../../redux/slices/Location';
const BasicUser=()=>{ 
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
     const [formError, setFormError] = useState({ name: false, email: false, location: false, userType: false, password: false,mobile:false});
    const { location, isFetchLocation } = useSelector((state: any) => state.LocationSlice);

const { query, setQuery, filteredData: searchedData } = useSearch(employees, ["name", "userId", "mobile", "email", "userType"]);

const filteredData = searchedData.filter((item: any) => item.userType === "basicuser");

       const { toast, show } = useToast();
    const dispatch = useDispatch();

  const handleChange = (e: any) => {
        const { name, value, files } = e.target;
        setFormData(pre => ({
            ...pre,
            [name]: files ? files[0] : value
        }))
          setFormError((prevError) => ({
            ...prevError,
            [name]: !validateField(name, value)
        }));
    }
 const validateField = (name: string, value: string): boolean => {
        switch (name) {
            default:
                return value.trim().length > 0;
        }
    };
    const handleSave = async (e: React.FormEvent) => {
         e.preventDefault();
          const errors: any = {};
        let isValid = true;
        for (const [key, value] of Object.entries(formData)) {
            const fieldIsValid = validateField(key, value);
            errors[key] = !fieldIsValid;
            if (!fieldIsValid) isValid = false;
        }
        setFormError(errors);
        console.log(isValid, errors);

        if (!isValid) return;
        console.log(formData);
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
                employeeForm.append('location', formData.location);
                employeeForm.append('userType', 'basicuser');
                employeeForm.append('photo', formData.photo);
                 employeeForm.append('password', formData.password);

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
const deleteUserHandle = async (id: any) => {
        confirmDialog({
            message: 'Do you want to delete this record?',
            header: 'Delete Confirmation',
            icon: 'pi pi-info-circle',
            defaultFocus: 'reject',
            acceptClassName: 'p-button-danger',
            accept: async () => {
                setLoading(true);
                try {
                    const request: any = await deleteUserApi(id);
                    const response = await request.json();
                    if (request.status === 200) {
                        dispatch(deleteEmployee({ _id: id }));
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
                                                    <div className="forms-sample">
                                                        <div className="row">
                                                            <div className="col-md-6">
                                                                <div className="form-group">
        
                                                                    <label htmlFor="exampleInputName1">Full Name <span className="text-danger">*</span></label>
                                                                    <input
                                                                        type="text"
        
                                                                        className={`form-control ${formError.name ? 'is-invalid' : ''}`}
                                                                        id="exampleInputName1"
                                                                        placeholder="Eg, Jhon Dou"
                                                                        name="name"
                                                                        value={formData?.name}
                                                                        onChange={handleChange}
                                                                    />
                                                                    {
                                                                        formError.name && <p className="text-danger float-right mr-1">please enter valid Name</p>
                                                                    }
                                                                </div>
                                                            </div>
                                                            <div className="col-md-6">
                                                                <div className="form-group">
        
                                                                    <label htmlFor="exampleInputName1">Password <span className="text-danger">*</span></label>
                                                                    <input
                                                                        type="text"
                                                                        className={`form-control ${formError.password ? 'is-invalid' : ''}`}
                                                                        id="exampleInputName1"
                                                                        placeholder="Eg, ABC!@#"
                                                                        name="password"
                                                                        value={formData?.password}
                                                                        onChange={handleChange}
                                                                    />
                                                                    {
                                                                        formError.password && <p className="text-danger float-right mr-1">please enter valid Password</p>
                                                                    }
                                                                </div>
                                                            </div>
                                                            <div className="col-md-6">
                                                                <div className="form-group">
                                                                    <label htmlFor="locationSelect">Location <span className="text-danger">*</span></label>
                                                                    <select
        
                                                                        className={`form-control ${formError.location ? 'is-invalid' : ''}`}
                                                                        id="locationSelect"
                                                                        name="location"
                                                                        value={formData?.location || ""}
                                                                        onChange={handleChange}
                                                                    >
                                                                        <option value="">-- Select Location --</option>
                                                                        {location.map((loc: { _id: string; name: string }, index: number) => (
                                                                            <option key={index} value={loc._id}>
                                                                                {loc.name}
                                                                            </option>
                                                                        ))}
        
                                                                    </select>
                                                                    {
                                                                        formError.location && <p className="text-danger float-right mr-1">please enter valid location</p>
                                                                    }
                                                                </div>
                                                            </div>
        
                                                            <div className="col-md-6">
                                                                <div className="form-group">
                                                                    <label htmlFor="exampleInputEmail3">Email<span className="text-danger">*</span></label>
                                                                    <input
                                                                        type="email"
                                                                        className={`form-control ${formError.email ? 'is-invalid' : ''}`}
                                                                        id="exampleInputEmail3"
                                                                        placeholder="Eg, jhondou@email.com"
                                                                        name="email"
                                                                        value={formData?.email}
                                                                        onChange={handleChange}
                                                                    />
                                                                    {
                                                                        formError.email && <p className="text-danger float-right mr-1">please enter valid Email</p>
                                                                    }
                                                                </div>
                                                            </div>
                                                            <div className="col-md-6">
                                                                <div className="form-group">
        
                                                                    <label htmlFor="exampleInputEmail3">Mobile <span className="text-danger">*</span></label>
                                                                    <input
                                                                        type="number"
                                                                        className={`form-control ${formError.mobile ? 'is-invalid' : ''}`}
                                                                        id="exampleInputEmail3"
                                                                        placeholder="Eg, 9898989898"
                                                                        name="mobile"
                                                                        value={formData?.mobile}
                                                                        onChange={handleChange}
                                                                    />
                                                                    {
                                                                        formError.mobile && <p className="text-danger float-right mr-1">please enter valid Mobile No.</p>
                                                                    }
        
                                                                </div>
                                                            </div>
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
                                                                    <DataTable value={filteredData} paginator rows={5} rowsPerPageOptions={[5, 10, 25, 50]} tableStyle={{ minWidth: '20rem' }}>
                                                                        <Column header="Photo" style={{ width: '20%' }}
                                                                            body={(rowData) => <><img src={rowData?.photo} style={{ width: 80, height: 80 }} /></>}
                                                                        ></Column>
        
                                                                        <Column field="userId" header="Employee Id" style={{ width: '20%' }}></Column>
        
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
                                                                                {/* <FaRegTrashCan style={{ fontSize: 20, cursor: "pointer", marginRight: "10px", color: "red" }} onClick={() => deleteUserHandle(rowData._id)} /> */}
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

export default BasicUser