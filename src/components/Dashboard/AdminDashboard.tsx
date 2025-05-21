import { useEffect, useState } from "react";
import { getAdminDashboardApi } from "../../apis/reports";
import { ConfirmDialog } from "primereact/confirmdialog";
import { Toast } from "primereact/toast";
import Loading from "../Loading";
import { useToast } from "../../hooks/useToast";
import { Chart } from "primereact/chart";

const AdminDashboard = () => {
    const [loading, setLoading] = useState(false);
    const [dashboardData, setdashboardData] = useState<any>({});

    const [chartData, setChartData] = useState({});
    const [chartOptions, setChartOptions] = useState({});

    const [chartData2, setChartData2] = useState({});
    const [chartOptions2, setChartOptions2] = useState({});

    const [chartData3, setChartData3] = useState({});
    const [chartOptions3, setChartOptions3] = useState({});
    const [chartData4, setChartData4] = useState({});
    const [chartOptions4, setChartOptions4] = useState({});
    const { toast, show } = useToast();

    const getDashboardData = async () => {
        try {
            setLoading(true);
            const request: any = await getAdminDashboardApi();
            const response = await request.json();
         
            if (request.status === 200) {
                setdashboardData(response.data);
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
        getDashboardData();
    }, []);

    useEffect(() => {
        const documentStyle = getComputedStyle(document.documentElement);
        const data = {
            labels: ['Retail', 'Wholesale'],
            datasets: [
                {
                    data: [dashboardData?.totalDueRetailAmount, dashboardData?.totalDueWholesaleAmount],
                    backgroundColor: [
                        documentStyle.getPropertyValue('--yellow-500'),
                        documentStyle.getPropertyValue('--green-500')
                    ],
                    hoverBackgroundColor: [
                        documentStyle.getPropertyValue('--yellow-400'),
                        documentStyle.getPropertyValue('--green-400')
                    ]
                }
            ]
        };
        const options = {
            cutout: '60%'
        };

        setChartData(data);
        setChartOptions(options);
    }, [dashboardData]);

    // ✅ FIXED: Only run when dashboardData updates, and add checks
    useEffect(() => {
        if (dashboardData?.orderUserTypeSummary) {
            const documentStyle = getComputedStyle(document.documentElement);
            const data = {
                labels: ['New Users', 'Old Users'],
                datasets: [
                    {
                        data: [dashboardData.orderUserTypeSummary.new || 0, dashboardData.orderUserTypeSummary.old || 0],
                        backgroundColor: [
                            documentStyle.getPropertyValue('--blue-500'),
                            documentStyle.getPropertyValue('--yellow-500'),
                            documentStyle.getPropertyValue('--green-500')
                        ],
                        hoverBackgroundColor: [
                            documentStyle.getPropertyValue('--blue-400'),
                            documentStyle.getPropertyValue('--yellow-400'),
                            documentStyle.getPropertyValue('--green-400')
                        ]
                    }
                ]
            };
            const options = {
                plugins: {
                    legend: {
                        labels: {
                            usePointStyle: true
                        }
                    }
                }
            };

            setChartData2(data);
            setChartOptions2(options);
        }
    }, [dashboardData]);

    useEffect(() => {
        const documentStyle = getComputedStyle(document.documentElement);
        const data = {
            labels: ['Total Users', 'Total Attendance'],
            datasets: [
                {
                    data: [dashboardData?.totalEmployees, dashboardData?.totalAttendedToday],
                    backgroundColor: [
                        documentStyle.getPropertyValue('--blue-500'),
                        documentStyle.getPropertyValue('--yellow-500'),
                        documentStyle.getPropertyValue('--green-500')
                    ],
                    hoverBackgroundColor: [
                        documentStyle.getPropertyValue('--blue-400'),
                        documentStyle.getPropertyValue('--yellow-400'),
                        documentStyle.getPropertyValue('--green-400')
                    ]
                }
            ]
        };
        const options = {
            plugins: {
                legend: {
                    labels: {
                        usePointStyle: true
                    }
                }
            }
        };

        setChartData4(data);
        setChartOptions4(options);
    }, [dashboardData]);

    useEffect(() => {
        const documentStyle = getComputedStyle(document.documentElement);
        const textColor = documentStyle.getPropertyValue('--text-color');
        const textColorSecondary = documentStyle.getPropertyValue('--text-color-secondary');
        const surfaceBorder = documentStyle.getPropertyValue('--surface-border');

        const retailData = dashboardData?.monthlySubtotals?.retail
            ? Object.values(dashboardData.monthlySubtotals.retail)
            : [];

        const wholesaleData = dashboardData?.monthlySubtotals?.wholesale
            ? Object.values(dashboardData.monthlySubtotals.wholesale)
            : [];

        const labels = dashboardData?.monthlySubtotals?.retail
            ? Object.keys(dashboardData.monthlySubtotals.retail)
            : [];

        const data = {
            labels,
            datasets: [
                {
                    type: 'bar',
                    label: 'Retail',
                    backgroundColor: documentStyle.getPropertyValue('--blue-500'),
                    data: retailData
                },
                {
                    type: 'bar',
                    label: 'Wholesale',
                    backgroundColor: documentStyle.getPropertyValue('--green-500'),
                    data: wholesaleData
                }
            ]
        };

        const options = {
            maintainAspectRatio: false,
            aspectRatio: 0.8,
            plugins: {
                tooltips: {
                    mode: 'index',
                    intersect: false
                },
                legend: {
                    labels: {
                        color: textColor
                    }
                }
            },
            scales: {
                x: {
                    stacked: true,
                    ticks: {
                        color: textColorSecondary
                    },
                    grid: {
                        color: surfaceBorder
                    }
                },
                y: {
                    stacked: true,
                    ticks: {
                        color: textColorSecondary
                    },
                    grid: {
                        color: surfaceBorder
                    }
                }
            }
        };

        setChartData3(data);
        setChartOptions3(options);
    }, [dashboardData]);

    return (
        <>
            <ConfirmDialog />
            <Toast ref={toast} />
            {
                loading ? <Loading /> : <>
                    <div className="row grid-margin">
                        <div className="col-12">
                            <div className="card card-statistics">
                                <div className="card-body">
                                    <div className="d-flex flex-column flex-md-row align-items-center justify-content-between">
                                        <div className="statistics-item">
                                            <p><i className="icon-sm fa fa-user mr-2" />Retail Customer</p>
                                            <h2>{dashboardData?.customers?.find((x: any) => x._id == 'retail')?.count}</h2>
                                        </div>
                                        <div className="statistics-item">
                                            <p><i className="icon-sm fa fa-user mr-2" />Wholesale Customer</p>
                                            <h2>{dashboardData?.customers?.find((x: any) => x._id == 'wholesale')?.count}</h2>
                                        </div>
                                        <div className="statistics-item">
                                            <p><i className="icon-sm fas fa-hourglass-half mr-2" />Pending Enquire</p>
                                            <h2>{dashboardData?.enquire}</h2>
                                        </div>
                                        <div className="statistics-item">
                                            <p><i className="icon-sm fas fa-cloud-download-alt mr-2" />Products</p>
                                            <h2>{dashboardData?.products}</h2>
                                        </div>
                                        <div className="statistics-item">
                                            <p><i className="icon-sm fas fa-check-circle mr-2" />Today Orders</p>
                                            <h2>{(dashboardData?.retailOrders ?? 0) + (dashboardData?.wholesaleOrders ?? 0)}</h2>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="row">
                        <div className="col-md-6 grid-margin stretch-card">
                            <div className="card">
                                <div className="flex justify-content-center">
                                    <Chart type="doughnut" data={chartData} options={chartOptions} className="w-full md:w-30rem" />
                                </div>
                                <h5 className="text-center my-4">Sales Chart</h5>
                            </div>
                        </div>

                        <div className="col-md-6 grid-margin stretch-card">
                            <div className="card">
                                <div className="flex justify-content-center">
                                    <Chart type="pie" data={chartData2} options={chartOptions2} className="w-full md:w-30rem" />
                                </div>
                                <h5 className="text-center my-4">Users Chart</h5>
                            </div>
                        </div>

                        <div className="col-md-8 grid-margin stretch-card">
                            <div className="card">
                                <div className="flex justify-content-center">
                                    <Chart type="bar" data={chartData3} options={chartOptions3} />
                                </div>
                                <h5 className="text-center my-4">Sales Chart</h5>
                            </div>
                        </div>
                        <div className="col-md-4 grid-margin stretch-card">
                            <div className="card">
                                <div className="flex justify-content-center">
                                    <Chart type="pie" data={chartData4} options={chartOptions4} className="w-full md:w-30rem" />
                                </div>
                                <h5 className="text-center my-4">Users Chart</h5>
                            </div>
                        </div>
                    </div>
                </>
            }
        </>
    )
}

export default AdminDashboard;
