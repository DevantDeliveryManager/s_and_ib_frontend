import { Chart } from "primereact/chart"
import { confirmDialog, ConfirmDialog } from "primereact/confirmdialog"
import { Toast } from "primereact/toast"
import Loading from "../../components/Loading"
import { useEffect, useState } from "react"
import { useSelector } from 'react-redux'
import { useToast } from "../../hooks/useToast"
import { getAttendancebyDateMonthApi, saveClockOutApi, saveAttendanceApi } from "../../apis/hr/attendance"


const Attendance = () => {
    
    const [location, setLocation] = useState<any>({ lat: null, lon: null, error: null });
    const [loading, setLoading] = useState(false);
    const [userId, setUserId] = useState<string>("");
    const [chartData, setChartData] = useState({});
    const [chartOptions, setChartOptions] = useState({});
    const [attendanceData, setAttendanceData] = useState<any[]>([]);
    const [formData, setFormData] = useState({
        employeeId: "",
        clockIn: "",
        clockOut: "",
        location: "",
        lan: "",
        lat: "",
        attendanceDate: ""
    });
    

    const [clockInDisabled, setClockInDisabled] = useState(false);

    const { user } = useSelector((state: any) => state.AuthSlice);

    const { toast, show } = useToast();
    const [isClockedIn, setIsClockedIn] = useState(false);

    const today = new Date();
    const month: any = String(today.getMonth() + 1).padStart(2, "0");
    const year: any = String(today.getFullYear());

    const todayDate = new Date().toISOString().split("T")[0];

    // Find today's attendance record
    const todayAttendance = attendanceData.find(record => {
        return new Date(record.attendanceDate).toISOString().split("T")[0] === todayDate;
    });

    const todayClockIn = todayAttendance?.clockIn || "N/A";
    const todayClockOut = todayAttendance?.clockOut || "N/A";



    const handleClockIn = async () => {
        if (clockInDisabled) return;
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
                    const request: any = await saveAttendanceApi(formData);
                    const response = await request.json();
                    setIsClockedIn(true);
                    setClockInDisabled(true);
                    if (request.status === 200) {

                        show("success", "Done", response.message);
                        setAttendanceData(prevData => [
                            ...prevData,
                            {
                                attendanceDate: formData.attendanceDate,
                                clockIn: formData.clockIn,
                                clockOut: "",
                            }
                        ]);
                        setFormData({
                            ...formData,
                            employeeId: userId,
                            clockIn: new Date().toISOString(),
                            clockOut: "",
                            location: "",
                            lan: "",
                            lat: "",
                            attendanceDate: new Date().toISOString().split("T")[0]
                        });
                        setClockInDisabled(true);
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

    const handleClockOut = async () => {
        confirmDialog({
            message: "Are you sure you want to Clock Out?",
            header: "Clock Out Confirmation",
            icon: "pi pi-info-circle",
            acceptClassName: "p-button-danger",
            draggable: false,
            accept: async () => {
                setLoading(true);
                try {
                    const now = new Date();
                    const formattedTime = now.toLocaleTimeString("en-GB", { hour12: false });

                    const updatedData = { clockOut: formattedTime };

                    const request = await saveClockOutApi(userId, updatedData);
                    const response = await request.json();
                    setIsClockedIn(false);
                    if (request.ok) {
                        show("success", "Clocked Out!", response.message);

                        setAttendanceData(prevData =>
                            prevData.map(record => {
                                const formattedDate = new Date(record.attendanceDate).toISOString().split("T")[0];
                                return formattedDate === new Date().toISOString().split("T")[0]
                                    ? { ...record, clockOut: formattedTime }
                                    : record;
                            })
                        );
                        setIsClockedIn(false);
                    } else {
                        show("info", "Error", response.message);
                    }
                } catch (error) {
                    console.error("Clock-out error:", error);
                } finally {
                    setLoading(false);
                }
            },
        });
    };

    const formatDate = (dateString: string) => {
        return new Date(dateString).toISOString().split("T")[0]; // YYYY-MM-DD
    };


    useEffect(() => {
        const fetchAttendance = async () => {
            if (!userId) return;
            try {
                const response = await getAttendancebyDateMonthApi(userId, month, year);
                if (!response.ok) throw new Error("Failed to fetch attendance data");
                const data = await response.json();
                const attendance = data.data || [];
                setAttendanceData(attendance);
                const today = new Date().toISOString().split("T")[0];
                const todayEntry = attendance.find((x: any) => {
                    const formattedDate = new Date(x.attendanceDate).toISOString().split("T")[0];
                    return formattedDate === today;
                });
                // Check if there is an existing clock-in entry
                if (todayEntry) {
                    if (todayEntry.clockIn) {
                        setClockInDisabled(true); // Disable Clock In button
                    }

                    if (!todayEntry.clockOut) {
                        setIsClockedIn(true); // Keep Clock Out enabled until user clocks out
                    } else {
                        setIsClockedIn(false);
                    }
                } else {
                    // If no entry for today, enable Clock In and reset Clock Out state
                    setClockInDisabled(false);
                    setIsClockedIn(false);
                }
            } catch (error) {
                console.error("Error fetching attendance:", error);
            }
        };

        fetchAttendance();
    }, [userId, month, year]);

    useEffect(() => {
        if (userId) {
            const now = new Date();
            const formattedTime = now.toLocaleTimeString('en-GB', { hour12: false });
            setFormData(prev => ({
                ...prev,
                employeeId: userId,
                clockIn: formattedTime,
                attendanceDate: now.toISOString().split("T")[0]
            }));
        }
    }, [userId]);

    useEffect(() => {
        const documentStyle = getComputedStyle(document.documentElement);
        const totalDaysInMonth = new Date(year, month, 0).getDate();
        const totalPresent = attendanceData.length; // Total attendance records in the month
        const totalAbsent = totalDaysInMonth - totalPresent; // Absences = Total days - Present days
        const data = {
            labels: ["Present Days", "Absent Days"],
            datasets: [
                {
                    data: [totalPresent, totalAbsent],
                    backgroundColor: [
                        documentStyle.getPropertyValue('--green-500'),
                        documentStyle.getPropertyValue('--red-500'),
                        documentStyle.getPropertyValue('--green-500'),
                        documentStyle.getPropertyValue('--red-500'),
                        documentStyle.getPropertyValue('--gray-500'),
                    ],
                    hoverBackgroundColor: [
                        documentStyle.getPropertyValue('--green-400'),
                        documentStyle.getPropertyValue('--red-500'),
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
    }, [attendanceData, month, year]);

    useEffect(() => {
        if (user && user._id) {
            setUserId(user._id);
        }
    }, [user]);

    useEffect(() => {
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(
                (position) => {
                    setLocation({
                        lat: position.coords.latitude,
                        lon: position.coords.longitude,
                        error: null
                    });
                },
                (error) => {
                    setLocation({ lat: null, lon: null, error: error.message });
                }
            );
        } else {
            setLocation({ lat: null, lon: null, error: "Geolocation is not supported by this browser." });
        }
    }, []);

    useEffect(() => {
        setFormData(pre => ({ ...pre, lan: location.lon, lat: location.lat }));
    }, [location])


    return (
        <>
            <ConfirmDialog />
            <Toast ref={toast} />
            {
                loading ? <Loading /> : <>
                    <div className="page-header">
                        <h3 className="page-title">
                            Attendance
                        </h3>
                        <nav aria-label="breadcrumb">
                            <ol className="breadcrumb">
                                <li className="breadcrumb-item"><a href="#">Dashboard</a></li>
                                <li className="breadcrumb-item active" aria-current="page">Attendance</li>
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
                            <div className="card text-center bg-red">
                                <div className="card-body">
                                    <h5>Attendance</h5>
                                    <button
                                        className={`btn btn-lg mt-3 mb-4 ${isClockedIn ? "btn-danger" : "btn-success"}`}
                                        onClick={isClockedIn ? handleClockOut : handleClockIn}
                                        disabled={loading || (clockInDisabled && !isClockedIn)} // Disable Clock In if already clocked in
                                    >
                                        <b>{isClockedIn ? "Clock Out" : "Clock In"}</b>
                                    </button>
                                    <div className="border-top pt-3">
                                        <div className="row">
                                            <div className="col-6">
                                                <h6>Clock In at:</h6>
                                                <p>{todayClockIn}</p>
                                            </div>
                                            <div className="col-6">
                                                <h6>Clock Out at:</h6>
                                                <p>{todayClockOut}</p>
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
                                    <div className="col-md-12 grid-margin stretch-card">
                                        <div className="card">
                                            <div className="card-body">
                                                <div className="table-responsive">
                                                    <table className="table table-bordered">
                                                        <thead>
                                                            <tr>
                                                                <th>#</th>
                                                                <th>Attendance Date</th>
                                                                <th>Clock In</th>
                                                                <th>Clock Out</th>
                                                            </tr>
                                                        </thead>

                                                        <tbody>
                                                            {attendanceData.length > 0 ? (
                                                                attendanceData.map((record, index) => (
                                                                    <tr key={index} className="text-center">
                                                                        <td>{index + 1}</td>
                                                                        <td>{formatDate(record.attendanceDate)}</td>
                                                                        <td>{record.clockIn || "N/A"}</td>
                                                                        <td>{record.clockOut || "N/A"}</td>
                                                                    </tr>
                                                                ))
                                                            ) : (
                                                                <tr>
                                                                    <td colSpan={3} className="text-center p-4">
                                                                        No attendance records found
                                                                    </td>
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
            }
        </>
    )
}

export default Attendance