import { useEffect, useState } from "react";
import { assignPartnerForRequisitionApi, getRequisitionByIdApi } from "../../apis/requisition";
import { confirmDialog, ConfirmDialog } from "primereact/confirmdialog";
import { useToast } from "../../hooks/useToast";
import { Toast } from "primereact/toast";
import Loading from "../../components/Loading";
import { useParams } from "react-router";
import { useDispatch, useSelector } from "react-redux";
import { getLocationionApi } from '../../apis/location';
import { getLocation } from '../../redux/slices/Location';
import { getRouteApi } from "../../apis/route";
import { getRoute } from "../../redux/slices/RouteSlice";
import { getEmployeeApi } from "../../apis/employee";
import { getEmployee } from "../../redux/slices/EmployeeSlice";
import useDateFormat from "../../hooks/useDateFormat";
import { updateRequisition } from "../../redux/slices/RequisitionSlice";


const AssignPartnerForRequisition = () => {
    // ============== LOCAL STATES ==============
    const [loading, setLoading] = useState(false);
    const [modalData, setModalData] = useState<any>(null);
    const [readOnly, setReadOnly] = useState(false);

    const [routeList, setRouteList] = useState<any>([]);
    const [formData, setFormData] = useState({ delhiveryRouteNo: '', snibService: '', eWayBill: '', othersInfo: '', routeList: [] });
    const [formError, setFormError] = useState({ delhiveryRouteNo: false, snibService: false, eWayBill: false, othersInfo: false });

    // ============== REDUX STATES ==============
    const { location, isFetchLocation } = useSelector((state: any) => state.LocationSlice);
    const { employees, isFetchEmployee } = useSelector((state: any) => state.EmployeeSlice);
    const { route, isFetchRoute } = useSelector((state: any) => state.RouteSlice);

    // ============== HOOKS ==============
    const { requisitionId } = useParams();
    const { toast, show } = useToast();
    const { formatDateForDateField } = useDateFormat();
    const dispatch = useDispatch();


    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData((prevData) => {
            const updatedData = { ...prevData, [name]: value };
            return updatedData;
        });

        setFormError((prevError) => ({
            ...prevError,
            [name]: !validateField(name, value)
        }));
    };

    const validateField = (name: String, value: any): boolean => {
        switch (name) {
            default:
                return value.length > 0;
        }
    };

    // ============ MULTIPLE DELIVERY HANDLER ============
    const addRoute = () => {
        if (routeList[routeList.length - 1].deliveryPartner === '' || routeList[routeList.length - 1].pickupFrom === '' || routeList[routeList.length - 1].pickupDate === '' || routeList[routeList.length - 1].dropOutAt === '' || routeList[routeList.length - 1].dropOutDate === '') {
            show("warn", "Warning!", "Please fill all the fields");
            return;
        }
        setRouteList((prevData: any) => ([...prevData, { id: '', deliveryPartner: '', pickupFrom: '', pickupDate: '', dropOutAt: '', dropOutDate: '', vehicleNo: '' }]));
    }

    const removeRoute = (index: number) => {
        if (routeList.length === 1) {
            show("warn", "Warning!", "At least one route is required");
            return;
        }
        const updatedRoutes = [...routeList];
        updatedRoutes.splice(index, 1);
        setRouteList(updatedRoutes);
    }

    const handleChangeRoute = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>, index: number) => {
        const { name, value } = e.target;
        const updatedRoutes = [...routeList];
        updatedRoutes[index][name] = value;

        if (name === 'pickupDate') updatedRoutes[index].dropOutDate = '';

        setRouteList(updatedRoutes);
    };

    const updateRequisitionHandle = () => {
        const errors: any = {};
        let isValid = true;
        for (const [key, value] of Object.entries(formData)) {
            const fieldIsValid = validateField(key, value);
            errors[key] = !fieldIsValid;
            if (!fieldIsValid) isValid = false;
        }
        setFormError(errors);
        if (!isValid) return;

        if (routeList[routeList.length - 1].deliveryPartner === '' || routeList[routeList.length - 1].pickupFrom === '' || routeList[routeList.length - 1].pickupDate === '' || routeList[routeList.length - 1].dropOutAt === '' || routeList[routeList.length - 1].dropOutDate === '') {
            show("warn", "Warning!", "Please fill all the fields");
            return;
        }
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
                    const request: any = await assignPartnerForRequisitionApi(modalData?._id, formData);
                    const response = await request.json();
                    if (request.status === 200) {
                        setModalData(response.requisition[0])
                        dispatch(updateRequisition(response.requisition[0]));
                        show("success", "Done", response.message);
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

    // ============= ALL GET API CALL =============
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

    const getRequisitionByIdHandle = async () => {
        try {
            setLoading(true);
            const request: any = await getRequisitionByIdApi(requisitionId);
            const response = await request.json();
            if (request.status === 200) {
                setModalData(response.getData[0]);
            } else {
                show("info", "Sorry!", response.message);
            }
        } catch (error: any) {
            show("error", "Sorry!", error.message);
        } finally {
            setLoading(false);
        }
    };


    // ============ ALL USE EFFECT ============
    useEffect(() => {
        getRequisitionByIdHandle();
    }, [requisitionId]);

    useEffect(() => {
        setFormData((prevData) => ({
            ...prevData,
            routeList: routeList
        }));
    }, [routeList])

    useEffect(() => {
        setReadOnly(modalData?.routeList?.length > 0);
        // console.log(modalData);
        setFormData((pre: any) => ({
            ...pre,
            delhiveryRouteNo: modalData?.delhiveryRouteNo?._id,
            snibService: modalData?.snibService,
            eWayBill: modalData?.eWayBill,
            othersInfo: modalData?.othersInfo,
        }))
        setRouteList(modalData?.routeList?.length > 0 ? modalData?.routeList : [{ id: '', deliveryPartner: '', pickupFrom: modalData?.originFrom?._id, pickupDate: formatDateForDateField(modalData?.requisitionDate || null), dropOutAt: modalData?.shippedTo?._id, dropOutDate: '', vehicleNo: '' }])
    }, [modalData])

    useEffect(() => {
        console.log(routeList);
    }, [routeList])


    useEffect(() => {
        if (isFetchLocation === false) {
            getLocationionHandle();
        }
        if (isFetchEmployee === false) {
            getEmployeeHandle();
        }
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
                        <h3 className="page-title">Assign partner for {modalData?.billNo}</h3>
                        <nav aria-label="breadcrumb">
                            <ol className="breadcrumb">
                                <li className="breadcrumb-item"><a href="#">Dashboard</a></li>
                                <li className="breadcrumb-item active" aria-current="page">Assign Partner</li>
                            </ol>
                        </nav>
                    </div>

                    <div className="col-md-12 grid-margin stretch-card">
                        <div className="card">
                            <div className="card-body">
                                {/* <h4 className="card-title">Assign partner for </h4> */}
                                <div className="border rounded px-4 pt-4 mb-4 neboxshadow">
                                    <div className="col-lg-12">
                                        <h3 className="nameheadnew">
                                            <i className="fa-solid fa-cube newflat"></i>
                                            Assign Delivery Partner
                                        </h3>
                                    </div>
                                    {routeList.map((item: any, index: number) => (
                                        <div
                                            className="row border rounded pt-3 px-2 mb-3 shadow"
                                            key={index}
                                        >
                                            <input type={'hidden'} value={item._id || ''} />
                                            <div className="col-lg-4">
                                                <div className="form-group">
                                                    <label htmlFor="routeNo">
                                                        Delivery Partner<span className="text-danger">*</span>
                                                    </label>
                                                    <select
                                                        id="routeNo"
                                                        className={`form-control form-control-lg ${item.deliveryPartner ? "is-invalid" : ""
                                                            }`}
                                                        name="deliveryPartner"
                                                        value={item.deliveryPartner}
                                                        onChange={(e: any) => handleChangeRoute(e, index)}
                                                        disabled={readOnly}
                                                    >
                                                        <option value="">Select delivery partner</option>
                                                        {employees
                                                            .filter(
                                                                (item: any) => item.userType === "deliverypartner"
                                                            )
                                                            .map((item: any) => (
                                                                <option value={item._id}>{item.name}</option>
                                                            ))}
                                                    </select>
                                                </div>
                                            </div>
                                            <div className="col-lg-4">
                                                <div className="form-group">
                                                    <label htmlFor="grossWeight">
                                                        Pickup From<span className="text-danger">*</span>
                                                    </label>
                                                    <select
                                                        id="Origin Form"
                                                        className={`form-control form-control-lg ${item.pickupFrom ? "is-invalid" : ""
                                                            }`}
                                                        name="pickupFrom"
                                                        value={item.pickupFrom}
                                                        onChange={(e) => handleChangeRoute(e, index)}
                                                        disabled={readOnly}
                                                    >
                                                        <option value="">Select pickup location</option>
                                                        {location.map((item: any, index: number) => (
                                                            <option key={index} value={item._id}>
                                                                {item.name}
                                                            </option>
                                                        ))}
                                                    </select>
                                                </div>
                                            </div>
                                            <div className="col-lg-4">
                                                <div className="form-group">
                                                    <label htmlFor="grossWeight">
                                                        Drop Out At<span className="text-danger">*</span>
                                                    </label>
                                                    <select
                                                        id="Origin Form"
                                                        className={`form-control form-control-lg ${item.dropOutAt ? "is-invalid" : ""
                                                            }`}
                                                        name="dropOutAt"
                                                        value={item.dropOutAt}
                                                        onChange={(e) => handleChangeRoute(e, index)}
                                                        disabled={readOnly}
                                                    >
                                                        <option value="">Select pickup location</option>
                                                        {location.map((item: any, index: number) => (
                                                            <option key={index} value={item._id}>
                                                                {item.name}
                                                            </option>
                                                        ))}
                                                    </select>
                                                </div>
                                            </div>
                                            <div className="col-lg-3">
                                                <div className="form-group">
                                                    <label htmlFor="grossWeight">
                                                        Pickup Date<span className="text-danger">*</span>
                                                    </label>
                                                    <input
                                                        id="grossWeight"
                                                        type="date"
                                                        className={`form-control ${item.pickupDate ? "is-invalid" : ""
                                                            }`}
                                                        name="pickupDate"
                                                        // min={formData.requisitionDate}
                                                        value={formatDateForDateField(item.pickupDate)}
                                                        onChange={(e) => handleChangeRoute(e, index)}
                                                        readOnly={readOnly}
                                                    />
                                                </div>
                                            </div>
                                            <div className="col-lg-3">
                                                <div className="form-group">
                                                    <label htmlFor="grossWeight">
                                                        Drop Out Date<span className="text-danger">*</span>
                                                    </label>
                                                    <input
                                                        id="grossWeight"
                                                        type="date"
                                                        className={`form-control ${item.dropOutDate ? "is-invalid" : ""
                                                            }`}
                                                        min={item.pickupDate}
                                                        name="dropOutDate"
                                                        value={item.dropOutDate ? formatDateForDateField(item.dropOutDate) : ""}
                                                        onChange={(e) => handleChangeRoute(e, index)}
                                                        readOnly={readOnly ? readOnly : !item.pickupDate || item.pickupDate === ""}
                                                    />
                                                </div>
                                            </div>
                                            <div className="col-lg-3">
                                                <div className="form-group">
                                                    <label htmlFor="grossWeight">
                                                        Vehicle Number<span className="text-danger">*</span>
                                                    </label>
                                                    <input
                                                        id="grossWeight"
                                                        type="text"
                                                        className={`form-control ${item.vehicleNo ? "is-invalid" : ""
                                                            }`}
                                                        name="vehicleNo"
                                                        value={item.vehicleNo}
                                                        onChange={(e) => handleChangeRoute(e, index)}
                                                        readOnly={readOnly}
                                                    />
                                                </div>
                                            </div>
                                            <div className="col-lg-3 mt-4">
                                                <div className="form-group">
                                                    {
                                                        !readOnly && <>
                                                            {
                                                                routeList.length == index + 1 ? (<>
                                                                    <button className="btn btn-info mx-2" onClick={addRoute}>
                                                                        Add
                                                                    </button>
                                                                    {
                                                                        index != 0 && <button
                                                                            className="btn btn-danger"
                                                                            onClick={() => removeRoute(index)}>
                                                                            Remove
                                                                        </button>
                                                                    }
                                                                </>) : (<button
                                                                    className="btn btn-danger"
                                                                    onClick={() => removeRoute(index)}>
                                                                    Remove
                                                                </button>)
                                                            }
                                                        </>
                                                    }
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                                <div className="border rounded px-4 pt-4 mb-4 neboxshadow">
                                    <div className="row">
                                        <div className="col-lg-12">
                                            <h3 className="nameheadnew">
                                                <i className="fa-solid fa-cube newflat"></i>
                                                Additional Details
                                            </h3>
                                        </div>
                                        <div className="col-lg-4">
                                            <div className="form-group">
                                                <label htmlFor="routeNo">
                                                    Delivery Route No
                                                    <span className="text-danger">*</span>
                                                </label>
                                                <select
                                                    id="routeNo"
                                                    className={`form-control form-control-lg ${formError.delhiveryRouteNo ? "is-invalid" : ""
                                                        }`}
                                                    name="delhiveryRouteNo"
                                                    value={formData.delhiveryRouteNo}
                                                    onChange={(e: any) => handleChange(e)}
                                                    disabled={readOnly}
                                                >
                                                    <option value="">Select delivery route</option>
                                                    {route.map((item: any, index: number) => (
                                                        <option key={index} value={item._id}>
                                                            {item.routeNo}
                                                        </option>
                                                    ))}
                                                </select>
                                                {formError.delhiveryRouteNo && (
                                                    <p className="text-danger float-right mr-1">
                                                        Delhivery route no. is required
                                                    </p>
                                                )}
                                            </div>
                                        </div>
                                        <div className="col-lg-4">
                                            <div className="form-group">
                                                <label htmlFor="snibService">
                                                    S&IB Service
                                                    <span className="text-danger">*</span>
                                                </label>
                                                <input
                                                    id="snibService"
                                                    type="text"
                                                    className={`form-control ${formError.snibService ? "is-invalid" : ""
                                                        }`}
                                                    name="snibService"
                                                    placeholder="eg. S&IB-air-service"
                                                    value={formData.snibService}
                                                    onChange={(e) => handleChange(e)}
                                                    readOnly={readOnly}
                                                />
                                                {formError.snibService && (
                                                    <p className="text-danger float-right mr-1">
                                                        SNIB service is required
                                                    </p>
                                                )}
                                            </div>
                                        </div>
                                        <div className="col-lg-4">
                                            <div className="form-group">
                                                <label htmlFor="ewayBill">
                                                    E-way Bill<span className="text-danger">*</span>
                                                </label>
                                                <input
                                                    id="ewayBill"
                                                    type="text"
                                                    className={`form-control ${formError.eWayBill ? "is-invalid" : ""
                                                        }`}
                                                    name="eWayBill"
                                                    value={formData.eWayBill}
                                                    placeholder="eg. AB1234567890123"
                                                    onChange={(e) => handleChange(e)}
                                                    readOnly={readOnly}
                                                />
                                                {formError.eWayBill && (
                                                    <p className="text-danger float-right mr-1">
                                                        E-Way bill is required
                                                    </p>
                                                )}
                                            </div>
                                        </div>
                                        <div className="col-lg-12">
                                            <div className="form-group">
                                                <label htmlFor="othersType">
                                                    Others Info
                                                    <span className="text-danger">* </span>
                                                    (Max: 250 Characters)
                                                </label>
                                                <input
                                                    id="othersType"
                                                    type="text"
                                                    className={`form-control ${formError.othersInfo ? "is-invalid" : ""
                                                        }`}
                                                    name="othersInfo"
                                                    placeholder="eg. other information "
                                                    value={formData.othersInfo}
                                                    onChange={(e) => handleChange(e)}
                                                    readOnly={readOnly}
                                                />
                                                {formError.othersInfo && (
                                                    <p className="text-danger float-right mr-1">
                                                        Others info is required
                                                    </p>
                                                )}
                                            </div>
                                            {!readOnly && <div className="float-right pb-4">
                                                <button
                                                    className="btn btn-success mx-2"
                                                    onClick={updateRequisitionHandle}
                                                >
                                                    Save
                                                </button>
                                            </div>}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </>
            }
        </>
    );
};

export default AssignPartnerForRequisition;
