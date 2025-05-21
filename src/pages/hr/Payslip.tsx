import { useEffect, useRef, useState } from "react";
import { useReactToPrint } from "react-to-print";
import { getSalarisDetailsApi } from "../../apis/hr/payroll";
import { useToast } from "../../hooks/useToast";
import { useParams } from "react-router";
import { ConfirmDialog } from "primereact/confirmdialog";
import { Toast } from "primereact/toast";
import Loading from "../../components/Loading.js";

const Payslip = () => {
    const [loading, setLoading] = useState<any>(false);
    const [payrollData, setPayrollData] = useState<any>(null);

    const { payslipId } = useParams();
    const { toast, show } = useToast();

    const printComponentRef = useRef(null);


    const getPayslipHandle = async () => {
        try {
            setLoading(true);
            const request: any = await getSalarisDetailsApi(payslipId);
            const response = await request.json();
            // console.log('salaray detlsy',response)
            if (request.status === 200) {
                setPayrollData(response.salaryDetails);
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
        if (payslipId && !payrollData) {
            getPayslipHandle();
        }
    }, [payslipId])

    useEffect(() => {
        // console.log(payrollData);
    }, [payrollData])


    return (
        <>
            <ConfirmDialog />
            <Toast ref={toast} />
            <button
                // @ts-ignore
                onClick={useReactToPrint({
                    contentRef: printComponentRef,
                })}
                style={{
                    padding: "10px 20px",
                    backgroundColor: "#28a745",
                    color: "#fff",
                    border: "none",
                    borderRadius: "5px",
                    cursor: "pointer",
                    fontSize: "16px",
                    float: 'right'
                }}
            >
                Print Payslip
            </button>

            {
                loading ? <Loading /> : <>
                    <div style={{ textAlign: "center", padding: "20px", fontFamily: "Arial, sans-serif" }}>


                        {/* A4 Print Layout */}
                        <div
                            ref={printComponentRef}
                            style={{
                                width: "210mm",
                                height: "297mm",
                                margin: "0 auto",
                                padding: "15mm",
                                backgroundColor: "#fff",
                                display: "flex",
                                flexDirection: "column",
                                justifyContent: "space-between",
                                boxSizing: "border-box"
                            }}
                        >
                            <style>
                                {`
                                    @media print {
                                        body { margin: 0; padding: 0; }
                                        @page { size: A4; margin: 0; }
                                    }
                                `}
                            </style>

                            <h2 style={{ color: "#007bff", textAlign: "center", margin: "0" }}>Payslip</h2>
                            <p style={{ color: "#555", textAlign: "center", marginBottom: "10px" }}>
                                Salary Statement for <strong>{payrollData?.month} {payrollData?.year}</strong>
                            </p>

                            {/* Company & Employee Details */}
                            <div style={{ display: "flex", justifyContent: "space-between", padding: "15px", backgroundColor: "#f8f9fa", borderRadius: "5px" }}>
                                <div style={{ textAlign: "left" }}>
                                    <h4 style={{ margin: "0", color: "#007bff" }}>Company Name</h4>
                                    <p style={{ margin: "0", color: "#666" }}>123 Business Street, City, Country</p>
                                </div>
                                <div style={{ textAlign: "right" }}>
                                    <h4 style={{ margin: "0", color: "#007bff" }}>Employee Details</h4>
                                    <p style={{ margin: "0", color: "#666" }}>
                                        <strong style={{ color: "#000" }}>{payrollData?.employee?.name}</strong><br />
                                        <span>ID: {payrollData?.employee?.userId}</span><br />
                                        {payrollData?.employee?.mobile}
                                    </p>
                                </div>
                            </div>

                            {/* Earnings & Deductions */}
                            <div style={{ display: "flex", justifyContent: "space-between", marginTop: "20px", flexGrow: 1 }}>
                                {/* Earnings */}
                                <div style={{ width: "48%" }}>
                                    <h4 style={{ color: "#28a745", textAlign: "left" }}>Earnings</h4>
                                    <table style={{ width: "100%", borderCollapse: "collapse", border: "1px solid #28a745" }}>
                                        <thead>
                                            <tr style={{ backgroundColor: "#d4edda", color: "#155724" }}>
                                                <th style={{ padding: "10px", border: "1px solid #28a745" }}>Description</th>
                                                <th style={{ padding: "10px", border: "1px solid #28a745" }}>Amount</th>
                                            </tr>
                                        </thead>
                                        <tbody>

                                            {
                                                payrollData?.earnings?.map((x: any, index: any) => (
                                                    <tr key={index}>
                                                        <td style={{ padding: "10px", border: "1px solid #28a745", textAlign: "left" }}>{x.head}</td>
                                                        <td style={{ padding: "10px", border: "1px solid #28a745", fontWeight: "bold", color: "#28a745" }}>{x.amount}</td>
                                                    </tr>
                                                ))
                                            }


                                            <tr style={{ backgroundColor: "#f8f9fa" }}>
                                                <td style={{ padding: "10px", border: "1px solid #28a745", fontWeight: "bold" }}>Total Earnings</td>
                                                <td style={{ padding: "10px", border: "1px solid #28a745", fontWeight: "bold", color: "#28a745" }}>{payrollData?.totalEarnings}</td>
                                            </tr>
                                        </tbody>
                                    </table>
                                </div>

                                {/* Deductions */}
                                <div style={{ width: "48%" }}>
                                    <h4 style={{ color: "#dc3545", textAlign: "left" }}>Deductions</h4>
                                    <table style={{ width: "100%", borderCollapse: "collapse", border: "1px solid #dc3545" }}>
                                        <thead>
                                            <tr style={{ backgroundColor: "#f8d7da", color: "#721c24" }}>
                                                <th style={{ padding: "10px", border: "1px solid #dc3545" }}>Description</th>
                                                <th style={{ padding: "10px", border: "1px solid #dc3545" }}>Amount</th>
                                            </tr>
                                        </thead>
                                        <tbody>

                                            {
                                                payrollData?.deductions?.map((x: any, index: any) => (
                                                    <tr key={index}>
                                                        <td style={{ padding: "10px", border: "1px solid #dc3545", textAlign: "left" }}>{x.head}</td>
                                                        <td style={{ padding: "10px", border: "1px solid #dc3545", fontWeight: "bold", color: "#dc3545" }}>{x.amount}</td>
                                                    </tr>
                                                ))
                                            }

                                            <tr style={{ backgroundColor: "#f8f9fa" }}>
                                                <td style={{ padding: "10px", border: "1px solid #dc3545", fontWeight: "bold" }}>Total Deductions</td>
                                                <td style={{ padding: "10px", border: "1px solid #dc3545", fontWeight: "bold", color: "#dc3545" }}>{payrollData?.totalDeductions}</td>
                                            </tr>
                                        </tbody>
                                    </table>
                                </div>
                            </div>

                            {/* Net Pay */}
                            <div style={{ marginTop: "20px", padding: "15px", backgroundColor: "#343a40", borderRadius: "5px", textAlign: "center" }}>
                                <h3 style={{ color: "#fff", margin: "0" }}>Net Pay: <span style={{ backgroundColor: "#28a745", padding: "10px 20px", borderRadius: "5px", color: "#fff", fontWeight: "bold" }}>{payrollData?.netAmount}</span></h3>
                            </div>
                        </div>
                    </div>
                </>
            }
        </>
    )
}

export default Payslip;
