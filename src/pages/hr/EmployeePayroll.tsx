import { ConfirmDialog } from "primereact/confirmdialog"
import { Toast } from "primereact/toast"
import { useEffect, useState } from "react";
import { useToast } from "../../hooks/useToast";
import Loading from "../../components/Loading";
import { saveEmployeeSalaryApi } from "../../apis/hr/payroll";
import { getEmployeeApi } from "../../apis/employee";
import { getEmployee } from "../../redux/slices/EmployeeSlice";
import { useDispatch, useSelector } from "react-redux";
import { getAttendancebyDateMonthApi } from '../../apis/hr/attendance'
import { getEmployeesPayrollHeadApi, } from "../../apis/hr/employeespayrollHead"
import { getPayrollHead } from '../../redux/slices/HR/PayrollHeadSlice';
import { getSalarisLastDetailsApi } from '../../apis/hr/payroll'
const EmployeePayroll = () => {
    const [loading, setLoading] = useState(false);

    const { toast, show } = useToast();
    const dispatch = useDispatch();

    const [earnings, setEarnings] = useState([{ head: '', amount: 0 }]);
    const [deductions, setDeductions] = useState([{ head: '', amount: 0 }]);
    const [formData, setFormData] = useState<any>({ employee: '', month: '', year: '', presentDay: '', absentDay: '', earnings: [], deductions: [], totalEarnings: 0, totalDeductions: 0, netAmount: 0 });
    const [headData, setHeadData] = useState<any>()
    const { employees, isFetchEmployee } = useSelector((state: any) => state.EmployeeSlice);


    const changeFormData = (e: any) => {
        const { name, value } = e.target;
        setFormData((pre: any) => {
            return {
                ...pre,
                [name]: value
            };
        });
    };

    const onChnageEarning = (e: any, index: any) => {
        const { name, value } = e.target;
        setEarnings(earnings.map((earning, i) => {
            if (i === index) {
                return { ...earning, [name]: value };
            }
            return earning;
        }));
    }

    const onChnageDeduction = (e: any, index: any) => {
        const { name, value } = e.target;
        setDeductions(deductions.map((deduction, i) => {
            if (i === index) {
                return { ...deduction, [name]: value };
            }
            return deduction;
        }));
    }

    const addEarning = () => {
        if (earnings[earnings.length - 1].head == '' || earnings[earnings.length - 1].amount == 0) {
            show("error", "Sorry!", "Please fill previous field.");
            return;
        }
        setEarnings([...earnings, { head: '', amount: 0 }]);
    }

    const addDeduction = () => {
        if (deductions[deductions.length - 1].head == '' || deductions[deductions.length - 1].amount == 0) {
            show("error", "Sorry!", "Please fill previous field.");
            return;
        }
        setDeductions([...deductions, { head: '', amount: 0 }]);
    }

    const savePayrollHandle = async () => {
        const emptyFields = [];
        if (!formData.employee) emptyFields.push("Employee");
        if (!formData.month) emptyFields.push("Month");
        if (!formData.year) emptyFields.push("Year");
        if (!formData.year) emptyFields.push("Present days");
        if (!formData.absentDay) emptyFields.push("Absent days");
        if (!formData.earnings.length) emptyFields.push("Earnings");
        if (!formData.deductions.length) emptyFields.push("Deductions");

        if (emptyFields.length > 0) {
            show("info", "Validation fail", `Please fill in the required fields: ${emptyFields.join(", ")}`);
            return;
        }

        try {
            setLoading(true);
            const request: any = await saveEmployeeSalaryApi(formData);
            const response = await request.json();
            if (request.status === 200) {
                setDeductions([{ head: '', amount: 0 }]);
                setEarnings([{ head: '', amount: 0 }]);
                setFormData({ employee: '', month: '', year: '', presentDay: '', absentDay: '', earnings: [], deductions: [], totalEarnings: 0, totalDeductions: 0, netAmount: 0 });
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

    const getEmployeespayrollHead = async () => {
        try {
            setLoading(true);
            const request: any = await getEmployeesPayrollHeadApi();
            const response = await request.json();

            if (request.status === 200) {
                dispatch(getPayrollHead(response.data));
                setHeadData(response.data || []);
            } else {
                show("info", "Sorry!", response.message);
            }
        } catch (error: any) {
            show("error", "Sorry!", error.message);
        } finally {
            setLoading(false);
        }
    }

    const handleViewPayrollDetails = async () => {
        if (!formData.employee) return;
        try {
            setLoading(true);
            const request: any = await getSalarisLastDetailsApi(formData.employee);
            const response = await request.json();

            if (request.status === 200) {
                const data = response.data;

                setFormData((prev: any) => ({
                    ...prev,
                    month: data.month || '',
                    year: data.year || '',
                    presentDay: data.presentDay || 0,
                    absentDay: data.absentDay || 0,
                    totalEarnings: data.totalEarnings || 0,
                    totalDeductions: data.totalDeductions || 0,
                    netAmount: data.netAmount || 0,

                }));

                setEarnings(data.earnings || []);
                setDeductions(data.deductions || []);
            } else {
                show("info", "Sorry!", response.message);
            }
        } catch (error: any) {
            show("error", "Sorry!", error.message);
        } finally {
            setLoading(false);
        }
    };
    const currentYear = new Date().getFullYear();
    const yearOptions = [currentYear+1, currentYear, currentYear -1];

    useEffect(() => {
        const totalEarnings = earnings.reduce((acc, earning) => acc + Number(earning.amount), 0);
        const totalDeductions = deductions.reduce((acc, deduction) => acc + Number(deduction.amount), 0);

        setFormData({ ...formData, earnings, deductions, totalEarnings, totalDeductions, netAmount: totalEarnings - totalDeductions });
    }, [earnings, deductions])

    useEffect(() => {
        if (isFetchEmployee === false) {
            getEmployeeHandle();
        }
        getEmployeespayrollHead()
    }, [])

    useEffect(() => {
        const getAttendanceByMonthyear = async () => {
            if (!formData.employee || !formData.month || !formData.year) return;
            try {
                setLoading(true);
                const request: any = await getAttendancebyDateMonthApi(formData.employee, formData.month, formData.year);
                const response = await request.json();


                if (request.status === 200) {
                    const totalRecords = response.data.length;
                    const year = parseInt(formData.year);
                    const month = parseInt(formData.month); // 0-based for Date, so no -1 if you're getting month from 0
                    const totalDaysInMonth = new Date(year, month, 0).getDate();
                    const absentDays = totalDaysInMonth - totalRecords;

                    setFormData((prev: any) => ({
                        ...prev,
                        presentDay: totalRecords,
                        absentDay: absentDays,
                    }));
                } else {
                    show("info", "Sorry!", response.message);
                }
            } catch (error: any) {
                show("error", "Sorry!", error.message);
            } finally {
                setLoading(false);
            }
        };
        getAttendanceByMonthyear();
    }, [formData.employee, formData.month, formData.year]); // <-- Optional dependencies


    return (
        <>
            <ConfirmDialog />
            <Toast ref={toast} />
            {
                loading ? <Loading /> : <>
                    <div className="page-header">
                        <h3 className="page-title">
                            Employees Payroll
                        </h3>
                        <nav aria-label="breadcrumb">
                            <ol className="breadcrumb">
                                <li className="breadcrumb-item"><a href="#">Dashboard</a></li>
                                <li className="breadcrumb-item active" aria-current="page">Employees Payroll</li>
                            </ol>
                        </nav>
                    </div>

                    <div className="row">
                        <div className="col-12 grid-margin stretch-card">
                            <div className="card">
                                <div className="card-body">
                                    <div className="d-flex justify-content-between align-items-center mb-3">
                                        <h4 className="card-title mb-0"></h4>
                                        {
                                            formData.employee && (
                                                <button
                                                    className="btn btn-success"
                                                    onClick={handleViewPayrollDetails}
                                                >
                                                    View Payroll last  Details
                                                </button>
                                            )
                                        }
                                    </div>
                                    <div className="float-right">
                                        {/* <button className="btn btn-primary" onClick={() => setIsFormOpen(false)}>Show Employees</button> */}
                                    </div>

                                    {/* <p className="card-description">Basic form elements</p> */}
                                    <div className="forms-sample">

                                        <div className="row">
                                            <div className="col-md-6 offset-3">
                                                <div className="form-group">
                                                    <label htmlFor="exampleFormControlSelect1">Employee</label>
                                                    <select className="form-control form-control-lg" id="exampleFormControlSelect1"
                                                        name="employee"
                                                        value={formData.employee}
                                                        onChange={changeFormData}>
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

                                        <div className="row">
                                            <div className="col-md-3">
                                                <div className="form-group">
                                                    <label htmlFor="monthSelect">Month</label>
                                                    <select
                                                        className="form-control"
                                                        id="monthSelect"
                                                        name="month"
                                                        value={formData.month}
                                                        onChange={changeFormData}
                                                    >
                                                        <option value="">Select a month</option>
                                                        <option value="01">January</option>
                                                        <option value="02">February</option>
                                                        <option value="03">March</option>
                                                        <option value="04">April</option>
                                                        <option value="05">May</option>
                                                        <option value="06">June</option>
                                                        <option value="07">July</option>
                                                        <option value="08">August</option>
                                                        <option value="09">September</option>
                                                        <option value="10">October</option>
                                                        <option value="11">November</option>
                                                        <option value="12">December</option>
                                                    </select>
                                                </div>

                                            </div>
                                            <div className="col-md-3">
                                                <div className="form-group">
                                                    <label htmlFor="yearSelect">Year</label>
                                                    <select
                                                        className="form-control"
                                                        id="yearSelect"
                                                        name="year"
                                                        value={formData.year}
                                                        onChange={changeFormData}
                                                    >
                                                        <option value="">Select a year</option>
                                                        {yearOptions.map((year) => (
                                                            <option key={year} value={year}>
                                                                {year}
                                                            </option>
                                                        ))}
                                                    </select>
                                                </div>

                                            </div>
                                            <div className="col-md-3">
                                                <div className="form-group">
                                                    <label htmlFor="exampleInputEmail3">Present Days</label>
                                                    <input
                                                        type="number"
                                                        className="form-control"
                                                        id="exampleInputEmail3"
                                                        placeholder="Eg, 25"
                                                        name="presentDay"
                                                        value={formData.presentDay}
                                                        onChange={changeFormData}
                                                    />
                                                </div>
                                            </div>
                                            <div className="col-md-3">
                                                <div className="form-group">
                                                    <label htmlFor="exampleInputName1">Absent Days</label>
                                                    <input
                                                        type="number"
                                                        className="form-control"
                                                        id="exampleInputName1"
                                                        placeholder="Eg, 1"
                                                        name="absentDay"
                                                        value={formData.absentDay}
                                                        onChange={changeFormData}
                                                    />
                                                </div>
                                            </div>
                                        </div>
                                        <hr />
                                        <div className="row">
                                            <div className="col-md-6" style={{ maxHeight: '400px', overflowY: 'auto' }}>
                                                <h5 className="text-center">Earnings</h5>
                                                <hr />
                                                {
                                                    // @ts-ignore
                                                    earnings.map((earning, index) => (
                                                        <div className="row" key={index}>
                                                            <div className="col-md-8">
                                                                <div className="form-group">
                                                                    <label htmlFor="exampleInputEmail3">Earning Head</label>
                                                                    <select
                                                                        className="form-control form-control-lg"
                                                                        id="exampleInputEmail3"
                                                                        name="head"
                                                                        value={earning.head}
                                                                        onChange={(e) => onChnageEarning(e, index)}
                                                                    >
                                                                        <option value="">Select Earning Head</option>
                                                                        {Array.isArray(headData) && headData
                                                                            .filter(item => item.type === "Earning Head")
                                                                            .map((item, i) => (
                                                                                <option key={i} value={item.head}>{item.head}</option>
                                                                            ))}
                                                                    </select>
                                                                </div>
                                                            </div>
                                                            <div className="col-md-4">
                                                                <div className="form-group">
                                                                    <label htmlFor="exampleInputEmail3">Amount</label>
                                                                    <input
                                                                        type="number"
                                                                        className="form-control"
                                                                        id="exampleInputEmail3"
                                                                        placeholder="Eg, 2500"
                                                                        name="amount"
                                                                        value={earning.amount}
                                                                        onChange={(e) => onChnageEarning(e, index)}
                                                                    />
                                                                </div>
                                                            </div>
                                                        </div>
                                                    ))
                                                }
                                                <button className="btn btn-info float-right mb-2" onClick={addEarning}>Add More</button>
                                            </div>

                                            <div className="col-md-6" style={{ borderLeft: '1px solid #ccc', maxHeight: '400px', overflowY: 'auto' }}>
                                                <h5 className="text-center">Deductions</h5>
                                                <hr />
                                                {
                                                    // @ts-ignore
                                                    deductions.map((deduction, index) => (
                                                        <div className="row" key={index}>
                                                            <div className="col-md-8">
                                                                <div className="form-group">
                                                                    <label htmlFor="exampleInputEmail3">Deduction Head</label>
                                                                    <select
                                                                        className="form-control form-control-lg"
                                                                        id="exampleInputEmail3"
                                                                        name="head"
                                                                        value={deduction.head}
                                                                        onChange={(e) => onChnageDeduction(e, index)}
                                                                    >
                                                                        <option value="">Select Deduction Head</option>
                                                                        {Array.isArray(headData) && headData
                                                                            .filter(item => item.type === "Deduction Head")
                                                                            .map((item, i) => (
                                                                                <option key={i} value={item.head}>{item.head}</option>
                                                                            ))}
                                                                    </select>

                                                                </div>
                                                            </div>
                                                            <div className="col-md-4">
                                                                <div className="form-group">
                                                                    <label htmlFor="exampleInputEmail3">Amount</label>
                                                                    <input
                                                                        type="number"
                                                                        className="form-control"
                                                                        id="exampleInputEmail3"
                                                                        placeholder="Eg, 150"
                                                                        name="amount"
                                                                        value={deduction.amount}
                                                                        onChange={(e) => onChnageDeduction(e, index)}
                                                                    />
                                                                </div>
                                                            </div>
                                                        </div>
                                                    ))
                                                }
                                                <button className="btn btn-info float-right mb-2" onClick={addDeduction}>Add More</button>
                                            </div>
                                        </div>
                                        <hr />
                                        <div className="row">
                                            <div className="col-md-4">
                                                <div className="form-group">
                                                    <label htmlFor="exampleInputName1">Total Earnings</label>
                                                    <input
                                                        type="number"
                                                        className="form-control"
                                                        id="exampleInputName1"
                                                        value={formData.totalEarnings}
                                                        readOnly={true}
                                                    />
                                                </div>
                                            </div>
                                            <div className="col-md-4">
                                                <div className="form-group">
                                                    <label htmlFor="exampleInputName1">Total Deductions</label>
                                                    <input
                                                        type="number"
                                                        className="form-control"
                                                        id="exampleInputName1"
                                                        value={formData.totalDeductions}
                                                        readOnly={true}
                                                    />
                                                </div>
                                            </div>
                                            <div className="col-md-4">
                                                <div className="form-group">
                                                    <label htmlFor="exampleInputName1">Net Salary</label>
                                                    <input
                                                        type="number"
                                                        className="form-control"
                                                        id="exampleInputName1"
                                                        value={formData.netAmount}
                                                        readOnly={true}
                                                    />
                                                </div>
                                            </div>
                                        </div>

                                        <button type="submit" className="btn btn-primary mr-2" onClick={savePayrollHandle}>
                                            Save
                                        </button>

                                        <button className="btn btn-light">Cancel</button>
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

export default EmployeePayroll