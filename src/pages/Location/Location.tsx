import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import { useToast } from '../../hooks/useToast';
import { useEffect, useState } from 'react';
import { Toast } from 'primereact/toast';
import { useDispatch, useSelector } from 'react-redux';
import { ConfirmDialog, confirmDialog } from 'primereact/confirmdialog';
import Loading from '../../components/Loading';
import { saveLocationApi, getLocationionApi, updateLocationApi, statusUpdateLocationApi } from '../../apis/location';
import { saveLocation, getLocation, updateLocation } from '../../redux/slices/Location';
import { FaPenToSquare } from "react-icons/fa6";

const Location = () => {
    const [loading, setLoading] = useState(false);
    const [id, setId] = useState(null);
    const [formData, setFormdata] = useState({ name: "", city: "", pincode: "", address: "", ap1Name: "", ap1Phone: "", ap2Name: "", ap2Phone: "", lat: "", long: "" });

    const { location, isFetchLocation } = useSelector((state: any) => state.LocationSlice);

    const { toast, show } = useToast();
    const dispatch = useDispatch();

    const handleChange = (e: any) => {
        const { name, value, files } = e.target;
        setFormdata(pre => ({
            ...pre,
            [name]: files ? files[0] : value
        }))
    }

    const saveLocationHandle = async () => {
        const emptyFields: any = [];
        if (!formData.name.trim()) emptyFields.push("Name");
        if (!formData.city.trim()) emptyFields.push("City");
        if (!formData.pincode.trim()) emptyFields.push("Pincode");
        if (!formData.address.trim()) emptyFields.push("Address");
        if (!formData.ap1Name.trim()) emptyFields.push("Contact Person 1 Name");
        if (!formData.ap1Phone.trim()) emptyFields.push("Contact Person 1 Phone");
        if (!formData.ap2Name.trim()) emptyFields.push("Contact Person 2 Name");
        if (!formData.ap2Phone.trim()) emptyFields.push("Contact Person 2 Phone");

        if (formData.pincode && !/^\d{6}$/.test(formData.pincode.trim())) {
            emptyFields.push("Valid Pincode (6 digits)");
        }
        const phonePattern = /^(\+?\d{10,15})$/;
        if (formData.ap1Phone && !phonePattern.test(formData.ap1Phone.trim())) {
            emptyFields.push("Valid Contact Person 1 Phone");
        }
        if (formData.ap2Phone && !phonePattern.test(formData.ap2Phone.trim())) {
            emptyFields.push("Valid Contact Person 2 Phone");
        }
        if (emptyFields.length > 0) {
            show("error", "Validation Failed", `Please fill in/enter valid: ${emptyFields.join(", ")}`);
            return;
        }

        try {
            setLoading(true);
            const request: any = await saveLocationApi(formData);
            const response = await request.json();
            if (request.status === 200) {
                dispatch(saveLocation(response.saveData));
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

    const updateLocationHandle = async () => {
        const emptyFields: any = [];
        if (!formData.name.trim()) emptyFields.push("Name");
        if (!formData.city.trim()) emptyFields.push("City");
        if (!formData.pincode.trim()) emptyFields.push("Pincode");
        if (!formData.address.trim()) emptyFields.push("Address");
        if (!formData.ap1Name.trim()) emptyFields.push("Contact Person 1 Name");
        if (!formData.ap1Phone.trim()) emptyFields.push("Contact Person 1 Phone");
        if (!formData.ap2Name.trim()) emptyFields.push("Contact Person 2 Name");
        if (!formData.ap2Phone.trim()) emptyFields.push("Contact Person 2 Phone");

        if (formData.pincode && !/^\d{6}$/.test(formData.pincode.trim())) {
            emptyFields.push("Valid Pincode (6 digits)");
        }
        const phonePattern = /^(\+?\d{10,15})$/;
        if (formData.ap1Phone && !phonePattern.test(formData.ap1Phone.trim())) {
            emptyFields.push("Valid Contact Person 1 Phone");
        }
        if (formData.ap2Phone && !phonePattern.test(formData.ap2Phone.trim())) {
            emptyFields.push("Valid Contact Person 2 Phone");
        }
        if (emptyFields.length > 0) {
            show("error", "Validation Failed", `Please fill in/enter valid: ${emptyFields.join(", ")}`);
            return;
        }


        try {
            setLoading(true);
            const request: any = await updateLocationApi(id, formData);
            const response = await request.json();
            if (request.status === 200) {
                dispatch(updateLocation(response.updateData));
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

    const getLocationionHandle = async () => {
        try {
            setLoading(true);
            const request: any = await getLocationionApi();
            const response = await request.json();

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

    // const deleteLocationHandle = async (id: any) => {
    //         confirmDialog({
    //             message: 'Do you want to delete this record?',
    //             header: 'Delete Confirmation',
    //             icon: 'pi pi-info-circle',
    //             defaultFocus: 'reject',
    //             acceptClassName: 'p-button-danger',
    //             accept: async () => {
    //                 setLoading(true);
    //                 try {
    //                     const request: any = await deleteLocationApi(id);
    //                     const response = await request.json();
    //                     if (request.status === 200) {
    //                         dispatch(deleteLocation({ _id: id }));
    //                         show("success", "Done", response.message);
    //                     } else {
    //                         show("info", "Sorry!", response.message);
    //                     }
    //                 } catch (error: any) {
    //                     show("error", "Sorry!", error.message);
    //                 } finally {
    //                     setLoading(false);
    //                 }
    //             },
    //         });
    //     }

    const statusUpdateEmployeeHandle = async (id: string, status: String) => {
        confirmDialog({
            message: 'Do you want to update status?',
            header: 'Delete Confirmation',
            icon: 'pi pi-info-circle',
            defaultFocus: 'reject',
            acceptClassName: 'p-button-danger',
            draggable: false,
            accept: async () => {
                try {
                    setLoading(true);
                    const request: any = await statusUpdateLocationApi(id, status);
                    const response = await request.json();
                    if (request.status === 200) {
                        dispatch(updateLocation(response.locatonData));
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
    const handleEdit = (data: any) => {
        confirmDialog({
            message: 'Do you want to edit?',
            header: 'Delete Confirmation',
            icon: 'pi pi-info-circle',
            defaultFocus: 'reject',
            acceptClassName: 'p-button-info',
            draggable: false,
            accept: async () => {
                setId(data._id);
                setFormdata({
                    name: data.name || '',
                    city: data.city || '',
                    pincode: data.pincode || '',
                    address: data.address || '',
                    lat: data.lat || '',
                    long: data.long || '',
                    ap1Name: data.ap1Name || '',
                    ap1Phone: data.ap1Phone || '',
                    ap2Name: data.ap2Name || '',
                    ap2Phone: data.ap2Phone || '',
                });
            }
        });
    }
    const handleCancle = () => {
        setId(null);
        setFormdata({ name: "", city: "", pincode: "", address: "", ap1Name: "", ap1Phone: "", ap2Name: "", ap2Phone: "", lat: "", long: "" });
    }

    useEffect(() => {
        if (isFetchLocation === false) {
            getLocationionHandle();
            ;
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
                            Location
                        </h3>
                        <nav aria-label="breadcrumb">
                            <ol className="breadcrumb">
                                <li className="breadcrumb-item"><a href="#">Dashboard</a></li>
                                <li className="breadcrumb-item active" aria-current="page">Location</li>
                            </ol>
                        </nav>
                    </div>
                    <div className="row">
                        <div className="col-md-4 grid-margin stretch-card">
                            <div className="card">
                                <div className="card-body">
                                    <h4 className="card-title">Save or Update Location</h4>
                                    <div className="forms-sample">
                                        <div className="form-group">
                                            <label htmlFor="exampleInputUsername1">Location Name<span className="text-danger">*</span></label>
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
                                            <label htmlFor="exampleInputUsername1">City<span className="text-danger">*</span></label>
                                            <input
                                                type="text"
                                                className="form-control"
                                                placeholder="Eg. Kolkata"
                                                name='city'
                                                value={formData?.city}
                                                onChange={handleChange}
                                            />
                                        </div>
                                        <div className="form-group">
                                            <label htmlFor="exampleInputUsername1">Pincode<span className="text-danger">*</span></label>
                                            <input
                                                type="number"
                                                className="form-control"
                                                placeholder="Eg. 700001"
                                                name='pincode'
                                                value={formData?.pincode}
                                                onChange={handleChange}
                                            />
                                        </div>
                                        <div className="form-group">
                                            <label htmlFor="exampleInputUsername1">Full Address<span className="text-danger">*</span></label>
                                            <textarea
                                                className="form-control"
                                                placeholder="Eg. About this Address"
                                                rows={6}
                                                name='address'
                                                value={formData?.address}
                                                onChange={handleChange}
                                            />
                                        </div>
                                        <h5>Conatct Person 1</h5>
                                        <div className="form-group">
                                            <label htmlFor="exampleInputUsername1">Name<span className="text-danger">*</span></label>
                                            <input
                                                type="text"
                                                className="form-control"
                                                placeholder="Eg. John Doe"
                                                name='ap1Name'
                                                value={formData?.ap1Name}
                                                onChange={handleChange}
                                            />
                                        </div>
                                        <div className="form-group">
                                            <label htmlFor="exampleInputUsername1">Phone<span className="text-danger">*</span></label>
                                            <input
                                                type="text"
                                                className="form-control"
                                                placeholder="Eg. +91xxxxxxxxxx"
                                                name='ap1Phone'
                                                value={formData?.ap1Phone}
                                                onChange={handleChange}
                                            />
                                        </div>

                                        <h5>Conatct Person 2</h5>
                                        <div className="form-group">
                                            <label htmlFor="exampleInputUsername1">Name<span className="text-danger">*</span></label>
                                            <input
                                                type="text"
                                                className="form-control"
                                                placeholder="Eg. John Doe"
                                                name='ap2Name'
                                                value={formData?.ap2Name}
                                                onChange={handleChange}
                                            />
                                        </div>
                                        <div className="form-group">
                                            <label htmlFor="exampleInputUsername1">Phone<span className="text-danger">*</span></label>
                                            <input
                                                type="text"
                                                className="form-control"
                                                placeholder="Eg. +91xxxxxxxxxx"
                                                name='ap2Phone'
                                                value={formData?.ap2Phone}
                                                onChange={handleChange}
                                            />
                                        </div>

                                        <div className="form-group">
                                            <label htmlFor="exampleInputUsername1">Latitude</label>
                                            <input
                                                type="number"
                                                className="form-control"
                                                placeholder="Eg. About this Address"
                                                name='lat'
                                                value={formData?.lat}
                                                onChange={handleChange}
                                            />
                                        </div>
                                        <div className="form-group">
                                            <label htmlFor="exampleInputUsername1">Longitude</label>
                                            <input
                                                type="number"
                                                className="form-control"
                                                placeholder="Eg. About this Address"
                                                name='long'
                                                value={formData?.long}
                                                onChange={handleChange}
                                            />
                                        </div>
                                        {
                                            id ? <button type="submit" className="btn btn-primary mr-2" onClick={updateLocationHandle}>Update</button> : <button type="submit" className="btn btn-primary mr-2" onClick={saveLocationHandle}>Save</button>
                                        }
                                        <button className="btn btn-light" onClick={handleCancle}>Cancel</button>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-md-8 grid-margin stretch-card">
                            <div className="card">
                                <div className="card-body">
                                    <h4 className="card-title">All Locations</h4>
                                    <DataTable value={location} paginator rows={5} rowsPerPageOptions={[5, 10, 25, 50]} tableStyle={{ minWidth: '20rem' }}>

                                        <Column field="name" header="Name" style={{ width: '20%' }}></Column>
                                        <Column field="address" header="Address" style={{ width: '20%' }}></Column>
                                        <Column field="lat" header="Lat" style={{ width: '20%' }}></Column>
                                        <Column field="long" header="Long" style={{ width: '20%' }}></Column>
                                        <Column header="Actions" style={{ width: '20%' }} body={(rowData: any) =>
                                            <>
                                                <FaPenToSquare style={{ fontSize: 20, cursor: "pointer", marginRight: "10px", color: "#392C70" }} onClick={() => handleEdit(rowData)} />
                                                {/* <FaRegTrashCan style={{ fontSize: 20, cursor: "pointer", marginRight: "10px", color: "red"}}   onClick={() => deleteLocationHandle(rowData._id)}/> */}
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

export default Location