import { useEffect, useState } from "react";
import { DataTable } from "primereact/datatable";
import { Column } from "primereact/column";
import { cancelRequisitionApi, getRequisitionApi, updateRequisitionApproveStatusApi } from "../../apis/requisition";
import { FaCircleXmark, FaEye, FaPrint, FaUserPlus } from "react-icons/fa6";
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


const RequisitionList = () => {
    const [loading, setLoading] = useState(false);
    const [statusFilter, setStatusFilter] = useState("");
    const [visible, setVisible] = useState(false);
    const [status, setStatus] = useState<any>(null);
    const [id, setId] = useState<any>(null);
    const [remarks, setRemarks] = useState<any>(null);
    const [reason, setReason] = useState<any>(null);
    const [agreed, setAgreed] = useState<any>(null);

    // @ts-ignore
    const [originFilter, setOriginFilter] = useState("");
    const [shippedToFilter, setShippedToFilter] = useState("");
    const [originFromFilter, setOriginFromFilter] = useState("");

    const { rejectreason, isFetchRejectReasonSlice } = useSelector((state: any) => state.RejectReasonSlice);
    const { requisitions, isFetchRequisition } = useSelector((state: any) => state.RequisitionSlice);
    const { location, isFetchLocation } = useSelector((state: any) => state.LocationSlice);

    const checkPermission = usePermissionCheck();
    const { formatDate } = useDateFormat();
    const { toast, show } = useToast();
    const navigate = useNavigate();
    const dispatch = useDispatch();



    const cancelRequisitionHandle = (id: String) => {
        confirmDialog({
            message: 'Are you sure you want to cancel?',
            header: 'Save Confirmation',
            icon: 'pi pi-info-circle',
            defaultFocus: 'reject',
            acceptClassName: 'p-button-danger',
            draggable: false,
            accept: async () => {
                setLoading(true);
                try {
                    const request: any = await cancelRequisitionApi(id);
                    const response = await request.json();
                    if (request.status === 200) {
                        dispatch(updateRequisition(response.requisitionData));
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
            const request: any = await updateRequisitionApproveStatusApi({ id, status, remarks, reason });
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
    }, []);

    const filteredRequisitions = requisitions.filter((req: any) => {
        const matchesStatus = statusFilter ? req.status === statusFilter : true;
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
                                            <option value="pending">Pending</option>
                                            <option value="shipped">Shipped</option>
                                            {/* <option value="inTransit">In Transit</option> */}
                                            <option value="delivered">Delivered</option>
                                            {/* <option value="completed">Completed</option> */}
                                            <option value="cancel">Cancelled</option>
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
                                    rows={10}
                                    rowsPerPageOptions={[5, 10, 25, 50]}
                                    tableStyle={{ minWidth: '50rem' }}
                                    stripedRows={true}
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
                                    <Column field="deliveryPartnerName" header="Delivery Partner" style={{ width: '15%' }} body={(rowData: any) => rowData.deliveryPartnerName || '-'} />

                                    {/* <Column header="Approve Status" style={{ width: '10%' }} body={(row) => (<>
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
                                                        setId(row._id);
                                                        setVisible(true);
                                                    }} >
                                                        <FaCheck /> Approve
                                                    </a>
                                                    <a className='dropdown-item btn' onClick={() => {
                                                        setStatus('Rejected');
                                                        setId(row._id);
                                                        setVisible(true);
                                                    }} >
                                                        <FaXmark /> Reject
                                                    </a>
                                                </div>
                                            </div>
                                        }
                                    </>)} /> */}

                                    <Column header="Status" style={{ width: '10%' }} body={(row) => (<>
                                        {
                                            <div className="btn-group">
                                                {row.status === "pending" && (
                                                    <button type="button" className="btn btn-warning">Pending</button>
                                                )}
                                                {row.status === "shipped" && (
                                                    <button type="button" className="btn btn-info">Shipped</button>
                                                )}
                                                {row.status === "inTransit" && (
                                                    <button type="button" className="btn btn-warning">In Transit</button>
                                                )}
                                                {row.status === "delivered" && (
                                                    <button type="button" className="btn btn-success">Delivered</button>
                                                )}
                                                {row.status === "completed" && (
                                                    <button type="button" className="btn btn-success">Completed</button>
                                                )}
                                                {row.status === "cancel" && (
                                                    <button type="button" className="btn btn-danger">Cancelled</button>
                                                )}
                                            </div>
                                        }
                                    </>)} />

                                    <Column
                                        header="Action"
                                        style={{ width: '20%' }}
                                        body={(rowData: any) => (
                                            <>
                                                {
                                                    rowData.status != 'cancel' && <FaPrint
                                                        onClick={() => navigate(`/viewRequisition/${rowData._id}`)}
                                                        title="View Requisition"
                                                        style={{ cursor: 'pointer', margin: '3px', fontSize: 20 }}
                                                    />
                                                }

                                                {
                                                    checkPermission('view_assign_delivery_partner') && <FaEye
                                                        onClick={() => navigate(`/ConsignmentView/${rowData._id}`)}
                                                        title="Assign Partner"
                                                        style={{ cursor: 'pointer', margin: '3px', fontSize: 22, color: 'green' }}
                                                    />
                                                }

                                                {
                                                    checkPermission('assign_delivery_partner') && rowData.assignedPartner == false && rowData.status == 'pending' && <FaUserPlus
                                                        onClick={() => navigate(`/AssignPartnerForRequisition/${rowData._id}`)}
                                                        title="Assign Partner"
                                                        style={{ cursor: 'pointer', margin: '3px', fontSize: 22, color: '#fcba0b' }}
                                                    />
                                                }

                                                {
                                                    checkPermission('cancel_requisition') && rowData.status != 'cancel' && rowData.assignedPartner == false && <FaCircleXmark
                                                        onClick={() => cancelRequisitionHandle(rowData._id)}
                                                        title="Assign Partner"
                                                        style={{ cursor: 'pointer', margin: '3px', fontSize: 20, color: 'red' }}
                                                    />
                                                }

                                            </>
                                        )}
                                    />
                                </DataTable>
                            </div>
                        </div>
                    </div>


                    <Dialog header='Status update Confirmation' visible={visible} onHide={() => { if (!visible) return; setVisible(false); }}
                        style={{ width: '30vw', height: 'auto' }} breakpoints={{ '960px': '75vw', '641px': '100vw' }} position='top' draggable={true}>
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

                        <button className="btn btn-danger mr-2" onClick={() => { setVisible(false); setId(null); setReason(null); setRemarks(null); setAgreed(null); setStatus(null) }}>Cancel</button>
                        <button className="btn btn-success" onClick={updateRequisitionApproveStatusHandle}>Submit</button>
                    </Dialog>
                </>
            }
        </>
    );
};

export default RequisitionList;