import { ConfirmDialog } from "primereact/confirmdialog"
import { Toast } from "primereact/toast"
import { useEffect, useState } from "react"
import Loading from "../../components/Loading"
import { useToast } from "../../hooks/useToast"
import useDateFormat from "../../hooks/useDateFormat"
import { getRequisitionLogsReportApi } from "../../apis/report"


const RequisitionAuditLog = () => {
    const [loading, setLoading] = useState(false);
    const [transactions, setTransactions] = useState([]);
    const [startDate, setStartDate] = useState('');
    const [endDate, setEndtDate] = useState('');

    const { toast, show } = useToast();
    const { formatDateTime } = useDateFormat();

    const getOrdersHandle = async () => {
        try {
            setLoading(true);
            const request: any = await getRequisitionLogsReportApi(startDate, endDate);
            const response = await request.json();
            if (request.status === 200) {
                setTransactions(response.getData);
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
        if (startDate && endDate) {
            getOrdersHandle();
        }
    }, [startDate, endDate])


    return (
        <>
            <ConfirmDialog />
            <Toast ref={toast} />
            {
                loading ? <Loading /> : <>
                    <div className="page-header">
                        <h3 className="page-title">
                            Requisition Audit Report
                        </h3>
                        <nav aria-label="breadcrumb">
                            <ol className="breadcrumb">
                                <li className="breadcrumb-item"><a href="#">Dashboard</a></li>
                                <li className="breadcrumb-item active" aria-current="page">Requisition Audit Report</li>
                            </ol>
                        </nav>
                    </div>

                    <div className="row">
                        <div className="col-12 grid-margin stretch-card">
                            <div className="card">
                                <div className="card-body">
                                    <div className="row">
                                        <div className="col-md-6">
                                            <div className="form-group">
                                                <label htmlFor="exampleInputName1">From Date</label>
                                                <input
                                                    type="date"
                                                    className="form-control"
                                                    value={startDate}
                                                    onChange={(e) => setStartDate(e.target.value)}
                                                />
                                            </div>
                                        </div>
                                        <div className="col-md-6">
                                            <div className="form-group">
                                                <label htmlFor="exampleInputName1">To Date</label>
                                                <input
                                                    type="date"
                                                    className="form-control"
                                                    value={endDate}
                                                    onChange={(e) => setEndtDate(e.target.value)}
                                                />
                                            </div>
                                        </div>
                                    </div>


                                    <div className="col-md-12 grid-margin stretch-card">
                                        <div className="card">
                                            <div className="card-body">
                                                <div className="table-responsive">
                                                    <table className="table table-bordered">
                                                        <thead>
                                                            <tr>
                                                                <th>#</th>
                                                                <th>Employee Name</th>
                                                                <th>Employee ID</th>
                                                                <th>Requisition U.N.</th>
                                                                <th>Action Type</th>
                                                                <th>Remarks</th>
                                                                <th>IP Address</th>
                                                                <th>Date & Time</th>
                                                            </tr>
                                                        </thead>
                                                        <tbody>
                                                            {
                                                                transactions.map((log: any, i: any) => (
                                                                    <tr>
                                                                        <td>{i + 1}</td>
                                                                        <td>{log?.actionBy?.name}</td>
                                                                        <td>{log?.actionBy?.userId}</td>
                                                                        <td>{log?.requisition?.uniqueNo}</td>
                                                                        <td>{log.action}</td>
                                                                        <td>{log.description}</td>
                                                                        <td>{log.ipAddress}</td>
                                                                        <td>{formatDateTime(log.createdAt)}</td>
                                                                    </tr>
                                                                ))
                                                            }
                                                        </tbody>
                                                    </table>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </>
            }
        </>
    )
}

export default RequisitionAuditLog