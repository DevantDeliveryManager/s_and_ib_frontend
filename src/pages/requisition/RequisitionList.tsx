import { useEffect, useState } from "react";
import { DataTable } from "primereact/datatable";
import { Column } from "primereact/column";
import { getRequisitionApi, updateRequisitionApproveStatusApi } from "../../apis/requisition";
import { FaCheck, FaEye, FaXmark } from "react-icons/fa6";
import useDateFormat from "../../hooks/useDateFormat";
import { ConfirmDialog, confirmDialog } from "primereact/confirmdialog";
import { useToast } from "../../hooks/useToast";
import { Toast } from "primereact/toast";
import Loading from "../../components/Loading";
import usePermissionCheck from "../../hooks/usePermissionCheck";
import { useNavigate } from "react-router";
import { useDispatch, useSelector } from "react-redux";
import { getRequisition, updateRequisition } from "../../redux/slices/RequisitionSlice";
import { getLocationionApi } from '../../apis/location';
import { getLocation } from '../../redux/slices/Location';

const RequisitionList = () => {
    const [loading, setLoading] = useState(false);
    const [statusFilter, setStatusFilter] = useState("");
    const [originFilter, setOriginFilter] = useState("");
    const [shippedToFilter, setShippedToFilter] = useState("");
    const [originFromFilter, setOriginFromFilter] = useState("");

    const { requisitions, isFetchRequisition } = useSelector((state: any) => state.RequisitionSlice);
    const { location, isFetchLocation } = useSelector((state: any) => state.LocationSlice);
    const checkPermission = usePermissionCheck();
    const { formatDate } = useDateFormat();
    const { toast, show } = useToast();
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const updateRequisitionApproveStatusHandle = async (id: string, status: String) => {
        confirmDialog({
            message: 'Do you want to update status?',
            header: 'Update Confirmation',
            icon: 'pi pi-info-circle',
            defaultFocus: 'reject',
            acceptClassName: 'p-button-success',
            draggable: false,
            accept: async () => {
                try {
                    setLoading(true);
                    const request: any = await updateRequisitionApproveStatusApi(id, status);
                    const response = await request.json();
                    if (request.status === 200) {
                        dispatch(updateRequisition(response.requisitionData));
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
        });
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
            console.log('api response is', response);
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

    useEffect(() => {
        if (isFetchRequisition === false) {
            getRequisitionHandle();
        }
        if (isFetchLocation === false) {
            getLocationionHandle();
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

                    {/* Filter section */}
                    <div className="row mb-3">
                        <div className="col-md-3">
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
                        <div className="col-md-3">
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
                        <div className="col-md-3">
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
                    <div className="col-md-12 grid-margin stretch-card">
                        <div className="card">
                            <div className="card-body">
                                <h4 className="card-title">All Requisitions</h4>
                                {/* Filters row */}
                                <div className="row mb-3">
                                    <div className="col-md-4">
                                        <div className="form-group">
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
                                    </div>

                                    <div className="col-md-4">
                                        <select
                                            className="form-control"
                                            value={originFilter}
                                            onChange={(e) => setOriginFilter(e.target.value)}
                                        >
                                            <option value="">All Origin From</option>
                                            {uniqueOrigins.map((origin, idx) => (
                                                <option key={idx} value={origin}>{origin}</option>
                                            ))}
                                        </select>
                                    </div>

                                    <div className="col-md-4">
                                        <select
                                            className="form-control"
                                            value={shippedToFilter}
                                            onChange={(e) => setShippedToFilter(e.target.value)}
                                        >
                                            <option value="">All Shipped To</option>
                                            {uniqueShippedTos.map((ship, idx) => (
                                                <option key={idx} value={ship}>{ship}</option>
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
                                        header="Requisition Date"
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
                                                    <a className='dropdown-item btn' onClick={() => updateRequisitionApproveStatusHandle(row._id, 'Approved')} >
                                                        <FaCheck /> Approve
                                                    </a>
                                                    <a className='dropdown-item btn' onClick={() => updateRequisitionApproveStatusHandle(row._id, 'Rejected')} >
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
                                            <FaEye onClick={() => navigate(`/viewRequisition/${rowData._id}`)} />
                                        )}
                                    />
                                </DataTable>
                            </div>
                        </div>
                    </div>
                </>
            }
        </>
    );
};

export default RequisitionList;
