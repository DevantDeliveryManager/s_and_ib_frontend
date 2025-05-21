import { Column } from "primereact/column"
import { ConfirmDialog } from "primereact/confirmdialog"
import { DataTable } from "primereact/datatable"
import { Toast } from "primereact/toast"
import Loading from "../../components/Loading"
import { useEffect, useState } from "react"
import useSearch from "../../hooks/useSearch"
import { useToast } from "../../hooks/useToast"
import { useNavigate } from "react-router"
import { getEmployeeSalariesApi } from "../../apis/hr/payroll"
import { FaEye, FaTrash } from "react-icons/fa6"

const EmployeePayrollList = () => {
    const [loading, setLoading] = useState<any>(false);
    const [payslips, setPayslips] = useState<any>([]);

    const [month, setMonth] = useState<any>(new Date().getMonth());
    const [year, setYear] = useState<any>(new Date().getFullYear());

    const navigate = useNavigate();
    const { query, setQuery, filteredData } = useSearch(payslips, ["name", "userId", "store.name", "mobile", "email"]);
    const { toast, show } = useToast();

    const getPayslipHandle = async () => {
        try {
            setLoading(true);
            const request: any = await getEmployeeSalariesApi(month, year);
            const response = await request.json();
            // console.log("getEmployeeSalariesApi",response)
            if (request.status === 200) {
                setPayslips(response.employeeSalaries);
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
        if (month && year) {
            getPayslipHandle();
        }
    }, [month, year])


    return (
        <>
            <ConfirmDialog />
            <Toast ref={toast} />
            {
                loading ? <Loading /> : <>
                    <div className="page-header">
                        <h3 className="page-title">
                            Payslip List
                        </h3>
                        <nav aria-label="breadcrumb">
                            <ol className="breadcrumb">
                                <li className="breadcrumb-item"><a href="#">Dashboard</a></li>
                                <li className="breadcrumb-item active" aria-current="page">Payslip List</li>
                            </ol>
                        </nav>
                    </div>

                    <div className="row">
                        <div className="col-md-4">
                            <div className="form-group">
                                <select className="form-control form-control-lg" value={month} onChange={(e) => setMonth(e.target.value)}>
                                    <option value="">Select Month</option>
                                    <option value="1">January</option>
                                    <option value="2">February</option>
                                    <option value="3">March</option>
                                    <option value="4">April</option>
                                    <option value="5">May</option>
                                    <option value="6">June</option>
                                    <option value="7">July</option>
                                    <option value="8">August</option>
                                    <option value="9">September</option>
                                    <option value="10">October</option>
                                    <option value="11">November</option>
                                    <option value="12">December</option>
                                </select>
                            </div>
                        </div>
                        <div className="col-md-4">
                            <div className="form-group">
                                <select className="form-control form-control-lg" value={year} onChange={(e) => setYear(e.target.value)}>
                                    <option value="">Select Year</option>
                                    {[...Array(6)].map((_, i) => {
                                        const year = new Date().getFullYear() - i;
                                        return (
                                            <option key={year} value={year}>
                                                {year}
                                            </option>
                                        );
                                    })}
                                </select>
                            </div>
                        </div>
                    </div>

                    <div className="row">
                        <div className="col-12 grid-margin stretch-card">
                            <div className="card">
                                <div className="card-body">
                                    <div className="float-right">
                                        <button className="btn btn-success mb-3" onClick={() => navigate('/employeePayroll')}>Generate Payslip</button>
                                    </div>
                                    <h4 className="card-title">Payslip List</h4>

                                    <div className="col-md-4 mb-3" style={{ justifySelf: "center" }}>
                                        <input
                                            type="text"
                                            className="form-control form-control-sm"
                                            placeholder="Search by Product Name or Category"
                                            value={query}
                                            onChange={(e) => setQuery(e.target.value)}
                                        />
                                    </div>

                                    <div className="col-md-12 grid-margin stretch-card">
                                        <div className="card">
                                            <div className="card-body">
                                                {/* <h4 className="card-title">Products</h4> */}
                                                <DataTable value={filteredData} paginator rows={5} rowsPerPageOptions={[5, 10, 25, 50]} tableStyle={{ minWidth: '20rem' }}>
                                                    <Column field="employee.name" header="Employee Name" style={{ width: '20%' }}></Column>
                                                    <Column field="employee.userId" header="Employee Id" style={{ width: '20%' }}></Column>

                                                    <Column field="month" header="Month" style={{ width: '20%' }}></Column>

                                                    <Column field="year" header="Year" style={{ width: '20%' }}></Column>

                                                    <Column field="netAmount" header="Net salary" style={{ width: '20%' }}></Column>

                                                    <Column header="Actions" style={{ width: '20%' }} body={(rowData: any) =>
                                                        <>
                                                            <FaTrash style={{ fontSize: 20, cursor: "pointer", marginRight: "10px", color: "#392C70" }} />

                                                            <FaEye style={{ fontSize: 20, cursor: "pointer", marginRight: "10px", color: "#392C70" }} onClick={() => navigate(`/payslip/${rowData._id}`)} />
                                                        </>
                                                    }></Column>

                                                </DataTable>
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

export default EmployeePayrollList