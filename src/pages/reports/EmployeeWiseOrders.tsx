import { ConfirmDialog } from "primereact/confirmdialog"
import { Toast } from "primereact/toast"
import { useEffect, useState } from "react"
import Loading from "../../components/Loading"
import { useToast } from "../../hooks/useToast"
import { getDateWiseOrderReportApi } from "../../apis/reports"
import useDateFormat from "../../hooks/useDateFormat"
import { useDispatch, useSelector } from "react-redux"
import { getEmployeeApi } from "../../apis/employee"
import { getEmployee } from "../../redux/slices/EmployeeSlice"


const EmployeeWiseOrders = () => {
    const [loading, setLoading] = useState(false);
    const [orders, setOrders] = useState([]);
    const [incentiveValue, setIncentiveValue] = useState<any>('');
    const [filterOrders, setFilterOrders] = useState([]);
    const [startDate, setStartDate] = useState('');
    const [endDate, setEndtDate] = useState('');
    const [selectedEmployee, setSelectedEmployee] = useState<any>('');
    const [totalOrderValue, setTotalOrderValue] = useState(0);
    const [totalOrders, setTotalOrders] = useState(0);
    const [totalInsentive, setTotalInsentive] = useState<any>(0);

    const { employees, isFetchEmployee } = useSelector((state: any) => state.EmployeeSlice);
    const { toast, show } = useToast();
    const { formatDate } = useDateFormat();
    const dispatch = useDispatch();


    const getOrdersHandle = async () => {
        try {
            setLoading(true);
            const request: any = await getDateWiseOrderReportApi(startDate, endDate);
            const response = await request.json();
            
            if (request.status === 200) {
                setOrders(response.getData);
                setFilterOrders(response.getData);
            } else {
                show("info", "Sorry!", response.message);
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

    useEffect(() => {
        if (startDate && endDate) {
            getOrdersHandle();
        }
    }, [startDate, endDate])

   useEffect(() => {
    setFilterOrders(
        orders.filter((x: any) => x.employeeId?.includes(selectedEmployee))
    );
}, [selectedEmployee]);


    useEffect(() => {
        const total = filterOrders.reduce((total: any, x: any) => total + x.grandTotal, 0)
        setTotalOrderValue(total)
        const incentive = (total * (incentiveValue / 100));
        setTotalInsentive(Number(incentive.toFixed()))
        setTotalOrders(filterOrders.length);
    }, [filterOrders, incentiveValue])


    useEffect(() => {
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
                            Employee Wise Sales Report
                        </h3>
                        <nav aria-label="breadcrumb">
                            <ol className="breadcrumb">
                                <li className="breadcrumb-item"><a href="#">Dashboard</a></li>
                                <li className="breadcrumb-item active" aria-current="page">Employee Wise Sales Report</li>
                            </ol>
                        </nav>
                    </div>


                    <div className="row">
                        <div className="col-md-4 grid-margin">
                            <div className="card">
                                <div className="card-body">
                                    <h4 className="card-title mb-0">Total Orders</h4>
                                    <div className="d-flex justify-content-between align-items-center">
                                        <div className="d-inline-block pt-3">
                                            <div className="d-md-flex">
                                                <h4 className="mb-0">{totalOrders}</h4>
                                                <div className="d-flex align-items-center ml-md-2 mt-2 mt-md-0">
                                                    {/* <i className="far fa-clock text-muted" /> */}
                                                </div>
                                            </div>
                                        </div>
                                        <div className="d-inline-block">
                                            <img src="./assets/images/order (1).png" height={50} width={50} />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-md-4 grid-margin">
                            <div className="card">
                                <div className="card-body">
                                    <h4 className="card-title mb-0">Total Orders Value</h4>
                                    <div className="d-flex justify-content-between align-items-center">
                                        <div className="d-inline-block pt-3">
                                            <div className="d-md-flex">
                                                <h4 className="mb-0">{totalOrderValue}</h4>
                                                <div className="d-flex align-items-center ml-md-2 mt-2 mt-md-0">
                                                    {/* <i className="far fa-clock text-muted" /> */}
                                                </div>
                                            </div>
                                        </div>
                                        <div className="d-inline-block">
                                            <img src="./assets/images/manifest.png" height={50} width={50} />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-md-4 grid-margin">
                            <div className="card">
                                <div className="card-body">
                                    <h4 className="card-title mb-0">Total Incentive</h4>
                                    <div className="d-flex justify-content-between align-items-center">
                                        <div className="d-inline-block pt-3">
                                            <div className="d-md-flex">
                                                <h4 className="mb-0">{totalInsentive}</h4>
                                                <div className="d-flex align-items-center ml-md-2 mt-2 mt-md-0">
                                                    {/* <i className="far fa-clock text-muted" /> */}
                                                </div>
                                            </div>
                                        </div>
                                        <div className="d-inline-block">
                                            <img src="./assets/images/incentive.png" height={50} width={50} />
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
                                                <input
                                                    type="date"
                                                    className="form-control"
                                                    value={startDate}
                                                    onChange={(e) => setStartDate(e.target.value)}
                                                />
                                            </div>
                                        </div>
                                        <div className="col-md-3">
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
                                        <div className="col-md-3">
                                            <div className="form-group">
                                                <label htmlFor="exampleInputName1">Enter Incentive %: </label>
                                                <input
                                                    type="number"
                                                    placeholder="Eg.1%"
                                                    className="form-control"
                                                    value={incentiveValue}
                                                    onChange={(e) => setIncentiveValue(Number(e.target.value))}
                                                />
                                            </div>
                                        </div>
                                        <div className="col-md-3">
                                            <div className="form-group">
                                                <label htmlFor="exampleInputName1">Employee</label>
                                                <select className="form-control form-control-lg" id="exampleFormControlSelect1"
                                                    value={selectedEmployee}
                                                    onChange={(e) => { setSelectedEmployee(e.target.value); }}
                                                >
                                                    <option value="">Select Employee</option>
                                                    {
                                                        employees.map((e: any) => (
                                                            <option value={e._id} key={e._id}>{e.name}</option>
                                                        ))
                                                    }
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
                                                                <th>Employee Name</th>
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
                                                                    <tr key={i} className={order.orderType == 'wholesale' ? 'bg-secondary' : ''}>
                                                                        < td > {i + 1}</td>
                                                                        <td>{order.orderId}</td>
                                                                        <td>
                                                                            {order.employeeId
                                                                                ?.map((id:any) => {
                                                                                    const emp = employees.find((e:any) => e._id === id);
                                                                                    return emp?.name || '';
                                                                                })
                                                                                .filter(Boolean)
                                                                                .join(', ')
                                                                            }
                                                                        </td>

                                                                        <td>{order.orderType}</td>
                                                                        <td>{formatDate(order.orderDate)}</td>
                                                                        <td>{order.grandTotal}</td>
                                                                        <td>{order.grandTotal}</td>
                                                                        <td className={order.status == 'completed' ? 'bg-success' : 'bg-warning'}>{order.status}</td>
                                                                        <td className={order.paymentStatus == 'paid' ? 'bg-success' : 'bg-warning'}>{order.paymentStatus}</td>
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

export default EmployeeWiseOrders