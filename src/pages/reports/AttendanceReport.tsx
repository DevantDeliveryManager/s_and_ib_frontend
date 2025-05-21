import { ConfirmDialog } from "primereact/confirmdialog";
import { Toast } from "primereact/toast";
import { useEffect, useState } from "react";
import Loading from "../../components/Loading";
import { useToast } from "../../hooks/useToast";
import { getAttendanceReportApi } from "../../apis/reports";
import { useSelector, useDispatch } from "react-redux";
import useDateFormat from "../../hooks/useDateFormat";
import { getEmployee } from "../../redux/slices/EmployeeSlice";
import { getEmployeeApi } from "../../apis/employee";
import { Chart } from 'primereact/chart';
const AttendanceReport = () => {
    const [loading, setLoading] = useState(false);
    const [attendance, setAttendance] = useState([]);
    const [startDate, setStartDate] = useState("");
    const [endDate, setEndtDate] = useState('');
    const [filterAttendance, setFilterAttendance] = useState([]);  // State for filtered data
    const { toast, show } = useToast();
    const [selectedEmployee, setSelectedEmployee] = useState<string>('');
    const { formatDate } = useDateFormat();
    const dispatch = useDispatch();
    const { employees, isFetchEmployee } = useSelector((state: any) => state.EmployeeSlice);
    const [chartData, setChartData] = useState({});
    const [chartOptions, setChartOptions] = useState({});



    const getAttendanceHandle = async () => {
        try {
            setLoading(true);
            const request = await getAttendanceReportApi(startDate, endDate);
            const response = await request.json();
            if (request.status === 200 && response.getData) {
                setAttendance(response.getData);
                // Apply filtering if an employee is selected
                setFilterAttendance(
                    response.getData.filter((record: any) =>
                        selectedEmployee ? record.employeeId._id === selectedEmployee : true
                    )
                );
            } else {
                setAttendance([]);
                setFilterAttendance([]);
                show("info", "Sorry!", response.message || "No data available.");
            }
        } catch (error: any) {
            setAttendance([]);
            setFilterAttendance([]);
            show("error", "Sorry!", error.message);
        } finally {
            setLoading(false);
        }
    };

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
    };

    useEffect(() => {
        if (startDate && endDate) {
            getAttendanceHandle();
        }
    }, [startDate, endDate]);

    useEffect(() => {
        if (selectedEmployee) {
            setFilterAttendance(attendance.filter((record: any) => record.employeeId._id === selectedEmployee));
        } else {
            setFilterAttendance(attendance);
        }
    }, [selectedEmployee, attendance]);


    useEffect(() => {
        if (!isFetchEmployee) {
            getEmployeeHandle();
        }
    }, []);

    useEffect(() => {
        const documentStyle = getComputedStyle(document.documentElement);

        if (startDate && endDate) {
            const start = new Date(startDate);
            const end = new Date(endDate);

            // Calculate total days in the selected range
            const totalDaysInRange = Math.ceil((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24)) + 1;

            const totalPresent = attendance.length; // Total attendance records
            const totalAbsent = totalDaysInRange - totalPresent; // Absences = Total days - Present days

            const backgroundColors = totalPresent > 0
                ? [documentStyle.getPropertyValue('--green-500'), documentStyle.getPropertyValue('--red-500')]
                : [documentStyle.getPropertyValue('--red-500')];

            const hoverBackgroundColors = totalPresent > 0
                ? [documentStyle.getPropertyValue('--green-400'), documentStyle.getPropertyValue('--red-400')]
                : [documentStyle.getPropertyValue('--red-400')];

            const data = {
                labels: totalPresent > 0 ? ["Present Days", "Absent Days"] : ["Absent Days"],
                datasets: [
                    {
                        data: totalPresent > 0 ? [totalPresent, totalAbsent] : [totalAbsent],
                        backgroundColor: backgroundColors,
                        hoverBackgroundColor: hoverBackgroundColors
                    }
                ]
            };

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
        }
    }, [attendance, startDate, endDate]);

    return (
        <>
            <ConfirmDialog />
            <Toast ref={toast} />

            {loading ? (
                <Loading />
            ) : (
                <>
                    <div className="page-header">
                        <h3 className="page-title">Attendance Report</h3>
                        <nav aria-label="breadcrumb">
                            <ol className="breadcrumb">
                                <li className="breadcrumb-item">
                                    <a href="#">Dashboard</a>
                                </li>
                                <li className="breadcrumb-item active" aria-current="page">
                                    Attendance Report
                                </li>
                            </ol>
                        </nav>
                    </div>
                    {startDate && endDate && filterAttendance.length > 0 && (
                        <div className="row">
                            <div className="col-md-4 grid-margin stretch-card">
                                <div className="card flex justify-content-center">
                                    <Chart
                                        type="pie"
                                        data={chartData}
                                        options={chartOptions}
                                        className="w-full md:w-20rem"
                                    />
                                </div>
                            </div>
                        </div>
                    )}

                    <div className="row">
                        <div className="col-12 grid-margin stretch-card">
                            <div className="card">
                                <div className="card-body">
                                    <div className="row">
                                        <div className="col-md-4">
                                            <div className="form-group">
                                                <label>From Date</label>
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
                                                <label>To Date</label>
                                                <input
                                                    type="date"
                                                    className="form-control"
                                                    value={endDate}
                                                    onChange={(e) => setEndtDate(e.target.value)}
                                                />
                                            </div>
                                        </div>
                                        <div className="col-md-4">
                                            <div className="form-group">
                                                <label>Employee</label>
                                                <select
                                                    className="form-control form-control-lg"
                                                    value={selectedEmployee}
                                                    onChange={(e) => setSelectedEmployee(e.target.value)}
                                                >
                                                    <option value="">Select Employee</option>
                                                    {employees.map((e: any) => (
                                                        <option value={e._id} key={e._id}>{e.name}</option>
                                                    ))}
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
                                                                <th>Employee ID</th>
                                                                <th>Employee Name</th>
                                                                <th>Clock In</th>
                                                                <th>Clock Out</th>
                                                                <th>Attendance Date</th>
                                                            </tr>
                                                        </thead>
                                                        <tbody>
                                                            {filterAttendance.length > 0 ? (
                                                                filterAttendance.map((order: any, i: number) => (
                                                                    <tr key={i}>
                                                                        <td>{i + 1}</td>
                                                                        <td>{order.employeeId._id}</td>
                                                                        <td>{order.employeeId.name}</td>
                                                                        <td>{order.clockIn}</td>
                                                                        <td>{order.clockOut}</td>
                                                                        <td>{formatDate(order.attendanceDate)}</td>
                                                                    </tr>
                                                                ))
                                                            ) : (
                                                                <tr>
                                                                    <td colSpan={6} className="text-center">No attendance records found.</td>
                                                                </tr>
                                                            )}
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
            )}
        </>
    );
};

export default AttendanceReport;
