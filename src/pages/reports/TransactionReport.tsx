import { ConfirmDialog } from "primereact/confirmdialog"
import { Toast } from "primereact/toast"
import { useEffect, useState } from "react"
import Loading from "../../components/Loading"
import { useToast } from "../../hooks/useToast"
import { getTransactionReportApi } from "../../apis/reports"
import useDateFormat from "../../hooks/useDateFormat"
import { Chart } from 'primereact/chart';


const TransactionReport = () => {
    const [loading, setLoading] = useState(false);
    const [transactions, setTransactions] = useState([]);
    const [startDate, setStartDate] = useState('');
    const [endDate, setEndtDate] = useState('');

    // @ts-ignore
    const [total, setTotal] = useState(0);
    const [totalCard, setTotalCard] = useState(0);
    const [totalCash, setTotalCash] = useState(0);
    const [totalUpi, setTotalUpi] = useState(0);
    const [totalIMPS, setTotalIMPS] = useState(0);
    const [totalNEFT, setTotalNEFT] = useState(0);
    const [totalCheque, setTotalCheque] = useState(0);

    const [chartData, setChartData] = useState({});
    const [chartOptions, setChartOptions] = useState({});

    const { toast, show } = useToast();
    const { formatDate } = useDateFormat();

    const getOrdersHandle = async () => {
        try {
            setLoading(true);
            const request: any = await getTransactionReportApi(startDate, endDate);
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
        transactions.forEach((x: any) => {
            switch (x.txnMode) {
                case "Card":
                    setTotalCard(pre => pre + x.amount);
                    break;
                case "Cash":
                    setTotalCash(pre => pre + x.amount);
                    break;
                case "NEFT":
                    setTotalNEFT(pre => pre + x.amount);
                    break;
                case "IMPS":
                    setTotalIMPS(pre => pre + x.amount);
                    break;
                case "Cheque":
                    setTotalCheque(pre => pre + x.amount);
                    break;
                case "UPI":
                    setTotalUpi(pre => pre + x.amount);
                    break;

                default:
                    setTotal(pre => + pre + x.amount);
                    break;
            }
        })
    }, [transactions])


    useEffect(() => {
        if (startDate && endDate) {
            getOrdersHandle();
        }
    }, [startDate, endDate])


    useEffect(() => {
        const documentStyle = getComputedStyle(document.documentElement);
        const data = {
            labels: ["Total Card", "Total Cash", "Total Cheque", "Total IMPS", "Total NEFT", "Total UPI"],
            datasets: [
                {
                    data: [totalCard, totalCash, totalCheque, totalIMPS, totalNEFT, totalUpi],
                    backgroundColor: [
                        documentStyle.getPropertyValue('--blue-500'),
                        documentStyle.getPropertyValue('--yellow-500'),
                        documentStyle.getPropertyValue('--green-500'),
                        documentStyle.getPropertyValue('--red-500'),
                        documentStyle.getPropertyValue('--gray-500'),
                    ],
                    hoverBackgroundColor: [
                        documentStyle.getPropertyValue('--blue-400'),
                        documentStyle.getPropertyValue('--yellow-400'),
                        documentStyle.getPropertyValue('--green-400'),
                        documentStyle.getPropertyValue('--red-400'),
                        documentStyle.getPropertyValue('--gray-400'),
                    ]
                }
            ]
        }
        const options = {
            plugins: {
                legend: {
                    labels: {
                        show: false,
                        usePointStyle: true
                    }
                }
            }
        };

        setChartData(data);
        setChartOptions(options);
    }, [totalCard, totalCash, totalCheque, totalIMPS, totalNEFT, totalUpi]);

    return (
        <>
            <ConfirmDialog />
            <Toast ref={toast} />
            {
                loading ? <Loading /> : <>
                    <div className="page-header">
                        <h3 className="page-title">
                            Transactions Report
                        </h3>
                        <nav aria-label="breadcrumb">
                            <ol className="breadcrumb">
                                <li className="breadcrumb-item"><a href="#">Dashboard</a></li>
                                <li className="breadcrumb-item active" aria-current="page">Transactions Report</li>
                            </ol>
                        </nav>
                    </div>

                    <div className="row">
                        <div className="col-md-4 grid-margin stretch-card">
                            <div className="card flex justify-content-center">
                                <Chart type="pie" data={chartData} options={chartOptions} className="w-full md:w-20rem" />
                            </div>
                        </div>
                        <div className="col-md-8 grid-margin stretch-card">
                            <div className="row">
                                <div className="col-md-4 grid-margin">
                                    <div className="card">
                                        <div className="card-body">
                                            <h4 className="card-title mb-0">Total in Card</h4>
                                            <div className="d-flex justify-content-between align-items-center">
                                                <div className="d-inline-block pt-3">
                                                    <div className="d-md-flex">
                                                        <h4 className="mb-0">₹ {totalCard}</h4>
                                                        <div className="d-flex align-items-center ml-md-2 mt-2 mt-md-0">
                                                            {/* <i className="far fa-clock text-muted" /> */}
                                                        </div>
                                                    </div>
                                                </div>
                                                <div className="d-inline-block">
                                                    <img src="./assets/images/atm-card.png" height={50} width={50} />
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-md-4 grid-margin">
                                    <div className="card">
                                        <div className="card-body">
                                            <h4 className="card-title mb-0">Total in Cash</h4>
                                            <div className="d-flex justify-content-between align-items-center">
                                                <div className="d-inline-block pt-3">
                                                    <div className="d-md-flex">
                                                        <h4 className="mb-0">₹ {totalCash}</h4>
                                                        <div className="d-flex align-items-center ml-md-2 mt-2 mt-md-0">
                                                            {/* <i className="far fa-clock text-muted" /> */}
                                                        </div>
                                                    </div>
                                                </div>
                                                <div className="d-inline-block">
                                                    <img src="./assets/images/rupee.png" height={50} width={50} />
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-md-4 grid-margin">
                                    <div className="card">
                                        <div className="card-body">
                                            <h4 className="card-title mb-0">Total in Cheque</h4>
                                            <div className="d-flex justify-content-between align-items-center">
                                                <div className="d-inline-block pt-3">
                                                    <div className="d-md-flex">
                                                        <h4 className="mb-0">₹ {totalCheque}</h4>
                                                        <div className="d-flex align-items-center ml-md-2 mt-2 mt-md-0">
                                                            {/* <i className="far fa-clock text-muted" /> */}
                                                        </div>
                                                    </div>
                                                </div>
                                                <div className="d-inline-block">
                                                    <img src="./assets/images/cheque.png" height={50} width={50} />
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-md-4 grid-margin">
                                    <div className="card">
                                        <div className="card-body">
                                            <h4 className="card-title mb-0">Total in UPI</h4>
                                            <div className="d-flex justify-content-between align-items-center">
                                                <div className="d-inline-block pt-3">
                                                    <div className="d-md-flex">
                                                        <h4 className="mb-0">₹ {totalUpi}</h4>
                                                        <div className="d-flex align-items-center ml-md-2 mt-2 mt-md-0">
                                                            {/* <i className="far fa-clock text-muted" /> */}
                                                        </div>
                                                    </div>
                                                </div>
                                                <div className="d-inline-block">
                                                    <img src="./assets/images/operation.png" height={50} width={50} />
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-md-4 grid-margin">
                                    <div className="card">
                                        <div className="card-body">
                                            <h4 className="card-title mb-0">Total in IMPS</h4>
                                            <div className="d-flex justify-content-between align-items-center">
                                                <div className="d-inline-block pt-3">
                                                    <div className="d-md-flex">
                                                        <h4 className="mb-0">₹ {totalIMPS}</h4>
                                                        <div className="d-flex align-items-center ml-md-2 mt-2 mt-md-0">
                                                            {/* <i className="far fa-clock text-muted" /> */}
                                                        </div>
                                                    </div>
                                                </div>
                                                <div className="d-inline-block">
                                                    <img src="./assets/images/cashless-payment.png" height={50} width={50} />
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-md-4 grid-margin">
                                    <div className="card">
                                        <div className="card-body">
                                            <h4 className="card-title mb-0">Total in NEFT</h4>
                                            <div className="d-flex justify-content-between align-items-center">
                                                <div className="d-inline-block pt-3">
                                                    <div className="d-md-flex">
                                                        <h4 className="mb-0">₹ {totalNEFT}</h4>
                                                        <div className="d-flex align-items-center ml-md-2 mt-2 mt-md-0">
                                                            {/* <i className="far fa-clock text-muted" /> */}
                                                        </div>
                                                    </div>
                                                </div>
                                                <div className="d-inline-block">
                                                    <img src="./assets/images/online-payment.png" height={50} width={50} />
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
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
                                                                <th>TXN ID</th>
                                                                <th>Type</th>
                                                                <th>Mode</th>
                                                                <th>Amount</th>
                                                                <th>Date</th>
                                                            </tr>
                                                        </thead>
                                                        <tbody>
                                                            {
                                                                transactions.map((order: any, i: any) => (
                                                                    <tr>
                                                                        <td>{i + 1}</td>
                                                                        <td>{order.txnId}</td>
                                                                        <td className={order.txnType == 'credit' ? "bg-success" : "bg-danger"}>{order.txnType}</td>
                                                                        <td>{order.txnMode}</td>
                                                                        <td>₹ {order.amount}</td>
                                                                        <td>{formatDate(order.txnDate)}</td>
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

export default TransactionReport