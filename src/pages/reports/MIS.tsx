import { ConfirmDialog } from "primereact/confirmdialog"
import { Toast } from "primereact/toast"
import { useEffect, useState } from "react"
import Loading from "../../components/Loading"
import { useToast } from "../../hooks/useToast"
import useDateFormat from "../../hooks/useDateFormat"
import { getMISReportApi } from "../../apis/report"
import { ExportCSV } from "../../components/ExportCSV"


const MIS = () => {
    const [loading, setLoading] = useState(false);
    const [mainData, setMainData] = useState([]);
    const [transactions, setTransactions] = useState([]);
    const [startDate, setStartDate] = useState('');
    const [endDate, setEndDate] = useState('');
    const [status, setStatus] = useState('');
    const [exportData, setExportData] = useState<any>(null);

    const { toast, show } = useToast();
    const { formatDate, formatDateTime } = useDateFormat();


    const getOrdersHandle = async () => {
        try {
            setLoading(true);
            const request: any = await getMISReportApi(startDate, endDate);
            const response = await request.json();
            if (request.status === 200) {
                setMainData(response.getData);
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

    useEffect(() => {
        setExportData(transactions.map((x: any, i: number) => ({
            "SL.": i++,
            "Bill No.": x.billNo,
            "Unique No.": x.uniqueNo,
            "Requisition Date": formatDate(x.createdAt),
            "Consignment Date": formatDate(x.requisitionDate),
            "Origin From": x.originFrom?.name,
            "Shipped To": x.shippedTo?.name,
            "Pickup Time": x.pickupTime,
            "Delivery Route": x.delhiveryRouteNo?.name,
            "Net Value (INR)": x.totalValue,
            "Net Weight (Grams)": x.netWeight,
            "Number of Packages": x.noOfPackages,
            "E-Way Bill": x.eWayBill,
            "Service": x.snibService,
            "Delivery By": x.routeList.at(-1)?.deliveryPartner?.name,
            "Pickup At": x.requisitionauditlogs[0] && formatDateTime(x.requisitionauditlogs[0]?.createdAt),
            "Delivery At": x.requisitionauditlogs[1] && formatDateTime(x.requisitionauditlogs[1]?.createdAt),
            "Status": x.status,
        })));
    }, [transactions])

    useEffect(() => {
        if (status) {
            setTransactions(mainData.filter((x: any) => x.status == status));
        } else {
            setTransactions(mainData);
        }
    }, [status])




    return (
        <>
            <ConfirmDialog />
            <Toast ref={toast} />
            {
                loading ? <Loading /> : <>
                    <div className="page-header">
                        <h3 className="page-title">
                            MIS Report
                        </h3>
                        <nav aria-label="breadcrumb">
                            <ol className="breadcrumb">
                                <li className="breadcrumb-item"><a href="#">Dashboard</a></li>
                                <li className="breadcrumb-item active" aria-current="page">MIS Report</li>
                            </ol>
                        </nav>
                    </div>

                    <div className="row">
                        <div className="col-12 grid-margin stretch-card">
                            <div className="card">
                                <div className="card-body">
                                    <div className="row">
                                        <div className="col-md-4">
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
                                        <div className="col-md-4">
                                            <div className="form-group">
                                                <label htmlFor="exampleInputName1">To Date</label>
                                                <input
                                                    type="date"
                                                    className="form-control"
                                                    value={endDate}
                                                    onChange={(e) => setEndDate(e.target.value)}
                                                />
                                            </div>
                                        </div>
                                        <div className="col-md-4">
                                            <div className="form-group">
                                                <label htmlFor="exampleInputName1">Status</label>
                                                <select className="form-control form-control-lg" id="exampleInputName1"
                                                    value={status}
                                                    onChange={(e) => setStatus(e.target.value)}
                                                >
                                                    <option value="">All</option>
                                                    <option value="delivered">Delivered</option>
                                                    <option value="shipped">Shipped</option>
                                                    <option value="pending">Pending</option>
                                                    <option value="cancel">Cancel</option>
                                                </select>
                                            </div>
                                        </div>
                                    </div>


                                    <div className="col-md-12 grid-margin stretch-card">
                                        <div className="card">
                                            <div className="card-body">
                                                {
                                                    exportData && exportData.length > 0 &&
                                                    <ExportCSV csvData={exportData} fileName={`transaction_report-${startDate} to ${endDate}`} />
                                                }
                                                <div className="table-responsive">
                                                    <table className="table table-bordered">
                                                        <thead>
                                                            <tr>
                                                                <th>#</th>
                                                                <th>Bill No.</th>
                                                                <th>Unique No.</th>
                                                                <th>Requisition Date</th>
                                                                <th>Consignment Date</th>
                                                                <th>Origin From</th>
                                                                <th>Shipped To</th>
                                                                <th>Pickup Time</th>
                                                                <th>Delivery Route</th>
                                                                <th>Net Value (INR)</th>
                                                                <th>Net Weight (Grams)</th>
                                                                <th>Number of Packages</th>
                                                                <th>E-Way Bill</th>
                                                                <th>Service</th>
                                                                <th>Delivery By</th>
                                                                <th>Pickup At</th>
                                                                <th>Delivery At</th>
                                                                <th>Status</th>
                                                            </tr>
                                                        </thead>
                                                        <tbody>
                                                            {
                                                                transactions.map((order: any, i: any) => (
                                                                    <tr>
                                                                        <td>{i + 1}</td>
                                                                        <td>{order.billNo}</td>
                                                                        <td>{order.uniqueNo}</td>
                                                                        <td>{formatDateTime(order.createdAt)}</td>
                                                                        <td>{formatDate(order.requisitionDate)}</td>
                                                                        <td>{order.originFrom?.name}</td>
                                                                        <td>{order.shippedTo?.name}</td>
                                                                        <td>{order.pickupTime}</td>
                                                                        <td>{order.delhiveryRouteNo?.name}</td>
                                                                        <td>{order.totalValue}</td>
                                                                        <td>{order.netWeight}</td>
                                                                        <td>{order.noOfPackages}</td>
                                                                        <td>{order.eWayBill}</td>
                                                                        <td>{order.snibService}</td>
                                                                        <td>{order.routeList.at(-1)?.deliveryPartner?.name}</td>
                                                                        <td>{order.requisitionauditlogs[0] && formatDateTime(order.requisitionauditlogs[0]?.createdAt)}</td>
                                                                        <td>{order.requisitionauditlogs[1] && formatDateTime(order.requisitionauditlogs[1]?.createdAt)}</td>
                                                                        <td>{order.status}</td>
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

export default MIS