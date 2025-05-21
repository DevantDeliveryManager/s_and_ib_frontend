import { ConfirmDialog } from "primereact/confirmdialog"
import { Toast } from "primereact/toast"
import { useEffect, useState } from "react"
import Loading from "../../components/Loading"
import { useToast } from "../../hooks/useToast"
import { getOrdersApi } from "../../apis/reports"
import useDateFormat from "../../hooks/useDateFormat"
import { Chart } from 'primereact/chart';


const OrderReport = () => {
    const [loading, setLoading] = useState(false);
    const [orders, setOrders] = useState([]);
    const [filterOrders, setFilterOrders] = useState([]);
    const [fromDate, setFromDate] = useState('');
    const [toDate, setToDate] = useState('');
    const [orderType, setOrderType] = useState('');
    const [pendingOrderPaymentDue, setPendingOrderPaymentDue] = useState(0);
    const [completeOrderPaymentPaid, setCompleteOrderPaymentPaid] = useState(0);
    const [completeOrderPaymentDue, setCompleteOrderPaymentDue] = useState(0);
    const [duePaymentAmount, setDuePaymentAmount] = useState(0);
    const [selectedCustomer, setSelectedCustomer] = useState('');
    const [chartData, setChartData] = useState({});
    const [chartOptions, setChartOptions] = useState({});
    const [customers, setCustomers] = useState([]);
    const { toast, show } = useToast();
    const { formatDate } = useDateFormat();

    const getOrdersHandle = async () => {
        try {
            setLoading(true);
            const request: any = await getOrdersApi();
            const response = await request.json();
            const uniqueCustomers = response.getData
                .map((order: any) => order.customer)
                .filter((value: any, index: number, self: any[]) =>
                    value && self.findIndex(v => v._id === value._id) === index
                );
            setCustomers(uniqueCustomers);
            if (request.status === 200) {
                setOrders(response.getData);
                // dispatch(getVendor(response.getData));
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
        let filtered = orders;

        if (selectedCustomer) {
            filtered = filtered.filter((x: any) => x.customer._id === selectedCustomer);
        }

        if (fromDate) {
            filtered = filtered.filter((x: any) => new Date(x.orderDate) >= new Date(fromDate));
        }

        if (toDate) {
            filtered = filtered.filter((x: any) => new Date(x.orderDate) <= new Date(toDate));
        }

        if (orderType) {
            filtered = filtered.filter((x: any) => x.orderType === orderType);
        }

        setFilterOrders(filtered);
    }, [orders, selectedCustomer, fromDate, toDate, orderType]);
    
    useEffect(() => {
        orders.forEach((x: any) => {
            const dueAmount = parseInt(x.paymentDetails[0]?.dueAmount) || 0;

            if (x.status === 'completed' && x.paymentStatus === 'due') {
                setCompleteOrderPaymentDue(pre => pre + 1);
                setDuePaymentAmount(pre => pre + dueAmount);
            }

            if (x.status === 'pending' && x.paymentStatus === 'due') {
                setPendingOrderPaymentDue(pre => pre + 1);
                setDuePaymentAmount(pre => pre + dueAmount);
            }

            if (x.status === 'completed' && x.paymentStatus === 'paid') {
                setCompleteOrderPaymentPaid(pre => pre + 1);
            }
        });
    }, [orders]);


    useEffect(() => {
        const documentStyle = getComputedStyle(document.documentElement);
        const data = {
            labels: ["Complete Order & Due", "Complete Order & Paid", "Pending Order & Due"],
            datasets: [
                {
                    data: [completeOrderPaymentDue, completeOrderPaymentPaid, pendingOrderPaymentDue],
                    backgroundColor: [
                        documentStyle.getPropertyValue('--yellow-500'),
                        documentStyle.getPropertyValue('--green-500'),
                        documentStyle.getPropertyValue('--blue-500'),
                    ],
                    hoverBackgroundColor: [
                        documentStyle.getPropertyValue('--yellow-400'),
                        documentStyle.getPropertyValue('--green-400'),
                        documentStyle.getPropertyValue('--blue-400'),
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
    }, [completeOrderPaymentDue, completeOrderPaymentPaid, pendingOrderPaymentDue]);

    useEffect(() => {
        getOrdersHandle();

    }, [])


    return (
        <>
            <ConfirmDialog />
            <Toast ref={toast} />
            {
                loading ? <Loading /> : <>
                    <div className="page-header">
                        <h3 className="page-title">
                            Orders Report
                        </h3>
                        <nav aria-label="breadcrumb">
                            <ol className="breadcrumb">
                                <li className="breadcrumb-item"><a href="#">Dashboard</a></li>
                                <li className="breadcrumb-item active" aria-current="page">Orders Report</li>
                            </ol>
                        </nav>
                    </div>


                    <div className="row">
                        <div className="col-md-6 grid-margin stretch-card">
                            <div className="card flex justify-content-center">
                                <Chart type="pie" data={chartData} options={chartOptions} className="w-full md:w-20rem" />
                            </div>
                        </div>
                        <div className="col-md-6 grid-margin stretch-card">
                            <div className="row">
                                <div className="col-md-6 grid-margin">
                                    <div className="card">
                                        <div className="card-body">

                                            <h4 className="card-title mb-0">Total Complete Orders & Paid</h4>
                                            <div className="d-flex justify-content-between align-items-center">
                                                <div className="d-inline-block pt-3">
                                                    <div className="d-md-flex">
                                                        <h4 className="mb-0">{completeOrderPaymentPaid}</h4>
                                                        <div className="d-flex align-items-center ml-md-2 mt-2 mt-md-0">
                                                            {/* <i className="far fa-clock text-muted" /> */}
                                                        </div>
                                                    </div>
                                                </div>
                                                <div className="d-inline-block">
                                                    <img src="./assets/images/commercial.png" height={50} width={50} />
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-md-6 grid-margin">
                                    <div className="card">
                                        <div className="card-body">
                                            <h4 className="card-title mb-0">Total Complete Orders & Due</h4>
                                            <div className="d-flex justify-content-between align-items-center">
                                                <div className="d-inline-block pt-3">
                                                    <div className="d-md-flex">
                                                        <h4 className="mb-0">{completeOrderPaymentDue}</h4>
                                                        <div className="d-flex align-items-center ml-md-2 mt-2 mt-md-0">
                                                            {/* <i className="far fa-clock text-muted" /> */}
                                                        </div>
                                                    </div>
                                                </div>
                                                <div className="d-inline-block">
                                                    <img src="./assets/images/booking.png" height={50} width={50} />
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-md-6 grid-margin">
                                    <div className="card">
                                        <div className="card-body">
                                            <h4 className="card-title mb-0">Total Pending Orders & Due</h4>
                                            <div className="d-flex justify-content-between align-items-center">
                                                <div className="d-inline-block pt-3">
                                                    <div className="d-md-flex">
                                                        <h4 className="mb-0">{pendingOrderPaymentDue}</h4>
                                                        <div className="d-flex align-items-center ml-md-2 mt-2 mt-md-0">
                                                            {/* <i className="far fa-clock text-muted" /> */}
                                                        </div>
                                                    </div>
                                                </div>
                                                <div className="d-inline-block">
                                                    <img src="./assets/images/pending-tasks.png" height={50} width={50} />
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-md-6 grid-margin">
                                    <div className="card">
                                        <div className="card-body">
                                            <h4 className="card-title mb-0">Total in Due Amount</h4>
                                            <div className="d-flex justify-content-between align-items-center">
                                                <div className="d-inline-block pt-3">
                                                    <div className="d-md-flex">
                                                        <h4 className="mb-0">₹ {duePaymentAmount}</h4>
                                                        <div className="d-flex align-items-center ml-md-2 mt-2 mt-md-0">
                                                            {/* <i className="far fa-clock text-muted" /> */}
                                                        </div>
                                                    </div>
                                                </div>
                                                <div className="d-inline-block">
                                                    <img src="./assets/images/economy.png" height={50} width={50} />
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
                                        <div className="col-md-3">
                                            <div className="form-group">
                                                <label htmlFor="exampleInputName1">From Date</label>
                                                <input type="date" className="form-control"
                                                    value={fromDate}
                                                    onChange={(e) => setFromDate(e.target.value)} />
                                            </div>
                                        </div>
                                        <div className="col-md-3">
                                            <div className="form-group">
                                                <label htmlFor="exampleInputName1">To Date</label>
                                                <input type="date" className="form-control"
                                                    value={toDate}
                                                    onChange={(e) => setToDate(e.target.value)} />
                                            </div>
                                        </div>
                                        <div className="col-md-3">
                                            <div className="form-group">
                                                <label>Customer</label>
                                                <select className="form-control form-control-lg"
                                                    value={selectedCustomer}
                                                    onChange={(e) => setSelectedCustomer(e.target.value)}>
                                                    <option value="">Select Customer</option>
                                                    {
                                                        customers.map((c: any) => (
                                                            <option key={c._id} value={c._id}>{c.name}</option>
                                                        ))
                                                    }
                                                </select>
                                            </div>
                                        </div>
                                        <div className="col-md-3">
                                            <div className="form-group">
                                                <label htmlFor="exampleInputName1">Order Type</label>
                                                <select className="form-control form-control-lg"
                                                    value={orderType}
                                                    onChange={(e) => setOrderType(e.target.value)}>
                                                    <option value="">Select Order Type</option>
                                                    <option value="retail">Retail</option>
                                                    <option value="wholesale">Wholesale</option>
                                                </select>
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
                                                                <th>Order ID</th>
                                                                <th>Customer Name</th>
                                                                <th>Order Type</th>
                                                                <th>Order Date</th>
                                                                <th>Amount</th>
                                                                <th>Due Amount</th>
                                                                <th>Order Status</th>
                                                                <th>Payment Status</th>
                                                            </tr>
                                                        </thead>
                                                        <tbody>
                                                            {
                                                                filterOrders.map((order: any, i: any) => (
                                                                    <tr key={i} className={order?.orderType == 'wholesale' ? 'bg-secondary' : ''}>
                                                                        < td > {i + 1}</td>
                                                                        <td>{order?.orderId}</td>
                                                                        <td>{order?.customer.name}</td>
                                                                        <td>{order?.orderType}</td>
                                                                        <td>{formatDate(order?.orderDate)}</td>
                                                                        <td>{order?.grandTotal}</td>
                                                                        <td>{order?.paymentDetails?.length ? order?.paymentDetails[0]?.dueAmount : order?.grandTotal}</td>
                                                                        <td className={order?.status == 'completed' ? 'bg-success' : 'bg-warning'}>{order?.status}</td>
                                                                        <td className={order?.paymentStatus == 'paid' ? 'bg-success' : 'bg-warning'}>{order?.paymentStatus}</td>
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
                    </div >
                </>
            }
        </>
    )
}

export default OrderReport