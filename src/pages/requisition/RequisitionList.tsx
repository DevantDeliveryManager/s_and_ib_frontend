import { useEffect, useState } from "react";
import { DataTable } from "primereact/datatable";
import { Column } from "primereact/column";
import { assignPartnerForRequisitionApi, getRequisitionApi, getRequisitionByIdApi, updateRequisitionApproveStatusApi } from "../../apis/requisition";
import { FaCheck, FaEye, FaXmark } from "react-icons/fa6";
import useDateFormat from "../../hooks/useDateFormat";
import { confirmDialog, ConfirmDialog } from "primereact/confirmdialog";
import { useToast } from "../../hooks/useToast";
import { Toast } from "primereact/toast";
import Loading from "../../components/Loading";
import usePermissionCheck from "../../hooks/usePermissionCheck";
import { useNavigate } from "react-router";
import { useDispatch, useSelector } from "react-redux";
import { getRequisition, updateRequisition } from "../../redux/slices/RequisitionSlice";
import { getLocationionApi } from '../../apis/location';
import { getLocation } from '../../redux/slices/Location';
import { Dialog } from "primereact/dialog";
import { getRejectReasonionApi } from "../../apis/RejectReason";
import { getRejectReason } from "../../redux/slices/RejectReason";
import { getRouteApi } from "../../apis/route";
import { getRoute } from "../../redux/slices/RouteSlice";
import { getEmployeeApi } from "../../apis/employee";
import { getEmployee } from "../../redux/slices/EmployeeSlice";


const RequisitionList = () => {
    // ============== LOCAL STATES ==============
    const [loading, setLoading] = useState(false);
    const [statusFilter, setStatusFilter] = useState("");
    const [visible, setVisible] = useState(false);
    const [visibleUpdateModal, setVisibleUpdateModal] = useState(false);
    const [status, setStatus] = useState<any>(null);
    const [modalData, setModalData] = useState<any>(null);
    const [remarks, setRemarks] = useState<any>(null);
    const [reason, setReason] = useState<any>(null);
    const [agreed, setAgreed] = useState<any>(null);

    const [routeList, setRouteList] = useState<any>([]);
    const [formData, setFormData] = useState({ delhiveryRouteNo: '', snibService: '', eWayBill: '', othersInfo: '', routeList: [] });
    const [formError, setFormError] = useState({ delhiveryRouteNo: false, snibService: false, eWayBill: false, othersInfo: false });

    // @ts-ignore
    const [originFilter, setOriginFilter] = useState("");
    const [shippedToFilter, setShippedToFilter] = useState("");
    const [originFromFilter, setOriginFromFilter] = useState("");

    // ============== REDUX STATES ==============
    const { rejectreason, isFetchRejectReasonSlice } = useSelector((state: any) => state.RejectReasonSlice);
    const { requisitions, isFetchRequisition } = useSelector((state: any) => state.RequisitionSlice);
    const { location, isFetchLocation } = useSelector((state: any) => state.LocationSlice);
    const { employees, isFetchEmployee } = useSelector((state: any) => state.EmployeeSlice);
    const { route, isFetchRoute } = useSelector((state: any) => state.RouteSlice);

    // ============== HOOKS ==============
    const checkPermission = usePermissionCheck();
    const { formatDate, formatDateForDateField } = useDateFormat();
    const { toast, show } = useToast();
    const navigate = useNavigate();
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

    useEffect(() => {
        console.log(modalData);
        setRouteList([{ deliveryPartner: '', pickupFrom: '', pickupDate: formatDateForDateField(modalData?.requisitionDate || null), dropOutAt: '', dropOutDate: '' }])
    }, [modalData])


    // ============ MULTIPLE DELIVERY HANDLER ============
    const addRoute = () => {
        if (routeList[routeList.length - 1].deliveryPartner === '' || routeList[routeList.length - 1].pickupFrom === '' || routeList[routeList.length - 1].pickupDate === '' || routeList[routeList.length - 1].dropOutAt === '' || routeList[routeList.length - 1].dropOutDate === '') {
            show("warn", "Warning!", "Please fill all the fields");
            return;
        }
        setRouteList((prevData: any) => ([...prevData, { deliveryPartner: '', pickupFrom: '', pickupDate: '', dropOutAt: '', dropOutDate: '' }]));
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
        if (!isValid) { setVisible(false); return };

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
                    const request: any = await assignPartnerForRequisitionApi('', formData);
                    const response = await request.json();
                    if (request.status === 200) {
                        // dispatch(saveRequisition(response.requisition));
                        show("success", "Done", response.message);
                        setRouteList([{ deliveryPartner: '', pickupFrom: '', pickupDate: '', dropOutAt: '', dropOutDate: '' }]);
                        setFormData(
                            { delhiveryRouteNo: '', snibService: '', eWayBill: '', othersInfo: '', routeList: [] }
                        );
                        setVisibleUpdateModal(false);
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

    const updateRequisitionApproveStatusHandle = async () => {
        if (!remarks || remarks.trim() === "") {
            show("warn", "Warning!", "Remarks is required!");
            return;
        }
        if (!agreed) {
            show("warn", "Warning!", "You must agree to update the status!");
            return;
        }
        if (status === 'Rejected' && (!reason || reason.trim() === "")) {
            show("warn", "Warning!", "Reason for rejection is required!");
            return;
        }

        try {
            setLoading(true);
            const request: any = await updateRequisitionApproveStatusApi({ id: modalData?.id, status, remarks, reason });
            const response = await request.json();
            if (request.status === 200) {
                dispatch(updateRequisition(response.requisitionData));
                setAgreed(null);
                setRemarks(null);
                setReason(null);
                setVisible(false);
                show("success", "Done!", response.message);
            } else {
                show("error", "Sorry!", response.message);
            }
        } catch (error: any) {
            show("error", "Sorry!", error.message);
        } finally {
            setLoading(false);
        }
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

    const getRequisitionHandle = async () => {
        try {
            setLoading(true);
            const request: any = await getRequisitionApi();
            const response = await request.json();
            if (request.status === 200) {
                dispatch(getRequisition(response.getData));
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

    const getRequisitionByIdHandle = async (id: String) => {
        try {
            setLoading(true);
            const request: any = await getRequisitionByIdApi(id);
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

    useEffect(() => {
        setFormData((prevData) => ({
            ...prevData,
            routeList: routeList
        }));
    }, [routeList])

    useEffect(() => {
        if (isFetchRequisition === false) {
            getRequisitionHandle();
        }
        if (isFetchLocation === false) {
            getLocationionHandle();
        }
        if (isFetchRejectReasonSlice === false) {
            getRejectReasonionHandle();
        }
        if (isFetchEmployee === false) {
            getEmployeeHandle();
        }
        if (isFetchRoute === false) {
            getRouteionHandle();
        }
    }, []);

    const filteredRequisitions = requisitions.filter((req: any) => {
        const matchesStatus = statusFilter ? req.approveStatus?.toLowerCase().includes(statusFilter.toLowerCase()) : true;
        const matchesOrigin = originFilter ? (
            req.originFrom?.name?.toLowerCase().includes(originFilter.toLowerCase()) ||
            req.shippedTo?.name?.toLowerCase().includes(originFilter.toLowerCase())
        ) : true;
        const matchesShippedTo = shippedToFilter ? req.shippedTo?._id === shippedToFilter : true;
        const matchesOriginFrom = originFromFilter ? req.originFrom?._id === originFromFilter : true;

        return matchesStatus && matchesOrigin && matchesShippedTo && matchesOriginFrom;
    });

    return (
        <>
            <ConfirmDialog />
            <Toast ref={toast} />
            {
                loading ? <Loading /> : <>
                    <div className="page-header">
                        <h3 className="page-title">Requisitions</h3>
                        <nav aria-label="breadcrumb">
                            <ol className="breadcrumb">
                                <li className="breadcrumb-item"><a href="#">Dashboard</a></li>
                                <li className="breadcrumb-item active" aria-current="page">Requisition</li>
                            </ol>
                        </nav>
                    </div>

                    <div className="col-md-12 grid-margin stretch-card">
                        <div className="card">
                            <div className="card-body">
                                {/* <h4 className="card-title">All Requisitions</h4> */}

                                {/* Filter section */}
                                <div className="row mb-4">
                                    <div className="col-md-4">
                                        <select
                                            className="form-control"
                                            value={statusFilter}
                                            onChange={(e) => setStatusFilter(e.target.value)}
                                        >
                                            <option value="">All Status</option>
                                            <option value="Pending">Pending</option>
                                            <option value="Approved">Approved</option>
                                            <option value="Rejected">Rejected</option>
                                        </select>
                                    </div>
                                    <div className="col-md-4">
                                        <select
                                            className="form-control"
                                            value={shippedToFilter}
                                            onChange={(e) => setShippedToFilter(e.target.value)}
                                        >
                                            <option value="">All Shipped To</option>
                                            {location.map((loc: any) => (
                                                <option key={loc._id} value={loc._id}>{loc.name}</option>
                                            ))}
                                        </select>
                                    </div>
                                    <div className="col-md-4">
                                        <select
                                            className="form-control"
                                            value={originFromFilter}
                                            onChange={(e) => setOriginFromFilter(e.target.value)}
                                        >
                                            <option value="">All Origin From</option>
                                            {location.map((loc: any) => (
                                                <option key={loc._id} value={loc._id}>{loc.name}</option>
                                            ))}
                                        </select>
                                    </div>
                                </div>

                                <DataTable
                                    value={filteredRequisitions}
                                    paginator
                                    rows={5}
                                    rowsPerPageOptions={[5, 10, 25, 50]}
                                    tableStyle={{ minWidth: '50rem' }}
                                >
                                    <Column field="billNo" header="Bill No" style={{ width: '15%' }} />
                                    <Column field="uniqueNo" header="Unique No" style={{ width: '15%' }} />
                                    <Column
                                        header="Consignment Date"
                                        style={{ width: '20%' }}
                                        body={(rowData: any) => formatDate(rowData.requisitionDate)}
                                    />
                                    <Column field="shippedTo.name" header="Shipped To " style={{ width: '20%' }} />
                                    <Column field="originFrom.name" header="Origin From  " style={{ width: '20%' }} />

                                    <Column header="Status" style={{ width: '10%' }} body={(row) => (<>
                                        {
                                            <div className="btn-group">
                                                {
                                                    row.approveStatus == 'Pending' ? (<button type="button" className="btn btn-warning">
                                                        Pending
                                                    </button>) : row.approveStatus == 'Approved' ? (<button type="button" className="btn btn-success">
                                                        Approved
                                                    </button>) : (<button type="button" className="btn btn-danger">
                                                        Rejected
                                                    </button>)
                                                }
                                                {
                                                    checkPermission('approve_reject_requisition') && row.approveStatus === 'Pending' ? (
                                                        <button
                                                            type="button"
                                                            className="btn btn-outline dropdown-toggle dropdown-toggle-split"
                                                            id="dropdownMenuSplitButton3"
                                                            data-toggle="dropdown"
                                                            aria-haspopup="true"
                                                            aria-expanded="false"
                                                        >
                                                            <span className="sr-only">Toggle Dropdown</span>
                                                        </button>
                                                    ) : null
                                                }
                                                <div
                                                    className="dropdown-menu"
                                                    aria-labelledby="dropdownMenuSplitButton3"
                                                    x-placement="bottom-start"
                                                    style={{
                                                        position: "absolute",
                                                        transform: "translate3d(103px, 37px, 0px)",
                                                        top: 0,
                                                        left: 0,
                                                        willChange: "transform"
                                                    }}
                                                >
                                                    <a className='dropdown-item btn' onClick={() => {
                                                        setStatus('Approved');
                                                        setModalData(row);
                                                        setVisible(true);
                                                    }} >
                                                        <FaCheck /> Approve
                                                    </a>
                                                    <a className='dropdown-item btn' onClick={() => {
                                                        setStatus('Rejected');
                                                        setModalData(row);
                                                        setVisible(true);
                                                    }} >
                                                        <FaXmark /> Reject
                                                    </a>
                                                </div>
                                            </div>
                                        }
                                    </>)} />

                                    <Column
                                        header="Action"
                                        style={{ width: '20%' }}
                                        body={(rowData: any) => (
                                            <>
                                                <FaEye onClick={() => navigate(`/viewRequisition/${rowData._id}`)} />
                                                <FaEye onClick={() => { getRequisitionByIdHandle(rowData._id); setVisibleUpdateModal(true); }} />
                                            </>
                                        )}
                                    />
                                </DataTable>
                            </div>
                        </div>
                    </div>


                    <Dialog
                        header="Update Delivery partner"
                        visible={visibleUpdateModal}
                        onHide={() => {
                            if (!visibleUpdateModal) return;
                            setVisibleUpdateModal(false);
                        }}
                        style={{ width: "auto", height: "auto" }}
                        breakpoints={{ "960px": "75vw", "641px": "100vw" }}
                        position="top"
                        draggable={true}
                        maximizable={true}
                    >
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
                                        />
                                        {formError.othersInfo && (
                                            <p className="text-danger float-right mr-1">
                                                Others info is required
                                            </p>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>


                        <div className="flex flex-column gap-3" style={{ height: "50vh" }}>
                            {routeList.map((item: any, index: number) => (
                                <div
                                    className="row border rounded pt-3 px-2 mb-3 shadow"
                                    key={index}
                                >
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
                                                value={item.pickupDate}
                                                onChange={(e) => handleChangeRoute(e, index)}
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
                                                value={item.dropOutDate}
                                                onChange={(e) => handleChangeRoute(e, index)}
                                                readOnly={!item.pickupDate || item.pickupDate === ""}
                                            />
                                        </div>
                                    </div>
                                    <div className="col-lg-3 mt-4">
                                        <div className="form-group">
                                            <button
                                                className="btn btn-danger"
                                                onClick={() => removeRoute(index)}
                                            >
                                                Remove
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                            <div className="float-right py-4">
                                <button className="btn btn-info mx-2" onClick={addRoute}>
                                    Add
                                </button>
                                <button
                                    className="btn btn-success mx-2"
                                    onClick={updateRequisitionHandle}
                                >
                                    Save
                                </button>
                            </div>
                        </div>
                    </Dialog>


                    <Dialog header='Status update Confirmation' visible={visible} onHide={() => { if (!visible) return; setVisible(false); }}
                        style={{ width: 'auto', height: 'auto' }} breakpoints={{ '960px': '75vw', '641px': '100vw' }} position='top' draggable={true}>
                        <div className="row">
                            {
                                status === 'Rejected' ? (
                                    <div className="col-lg-12">
                                        <div className="form-group">
                                            <label htmlFor="grossWeight">Reason of reject<span className="text-danger">*</span></label>
                                            <select id="Origin Form" className={`form-control form-control-lg`}
                                                name="dropOutAt"
                                                value={reason}
                                                onChange={(e) => setReason(e.target.value)}
                                            >
                                                <option value="">Select rejection reason</option>
                                                {
                                                    rejectreason.map((reason: any) => (
                                                        <option key={reason._id} value={reason.name}>{reason.name}</option>
                                                    ))
                                                }
                                            </select>
                                        </div>
                                    </div>
                                ) : null
                            }

                            <div className="col-lg-12">
                                <div className="form-group">
                                    <label htmlFor="grossWeight">Remarks<span className="text-danger">*</span></label>
                                    <input id="grossWeight" type="text"
                                        className={`form-control`}
                                        name="remarks"
                                        placeholder="Enter remarks"
                                        value={remarks}
                                        onChange={(e) => setRemarks(e.target.value)}
                                    />
                                </div>
                            </div>

                            <div className="col-lg-12">
                                <div className="form-group">
                                    <div className="form-check form-check-flat form-check-primary">
                                        <label className="form-check-label">
                                            <input
                                                type="checkbox"
                                                className="form-check-input"
                                                value={agreed ? "yes" : "no"}
                                                checked={agreed}
                                                onChange={(e) => setAgreed(e.target.checked)}
                                            />
                                            I agree for update status
                                            <i className="input-helper" />
                                        </label>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <button className="btn btn-danger mr-2" onClick={() => { setVisible(false); setModalData(null); setReason(null); setRemarks(null); setAgreed(null); setStatus(null) }}>Cancel</button>
                        <button className="btn btn-success" onClick={updateRequisitionApproveStatusHandle}>Submit</button>
                    </Dialog>
                </>
            }
        </>
    );
};

export default RequisitionList;
