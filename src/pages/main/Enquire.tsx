import { ConfirmDialog } from "primereact/confirmdialog"
import { Toast } from "primereact/toast"
import { useEffect, useState } from "react"
import Loading from "../../components/Loading"
import { getEnquireApi } from "../../apis/enquire"
import { useToast } from "../../hooks/useToast"
import { useDispatch, useSelector } from "react-redux"
import { getEnquire } from "../../redux/slices/EnquireSlice"
import { DataTable } from "primereact/datatable"
import { Column } from "primereact/column"
import { FaUpRightFromSquare } from "react-icons/fa6"


const Enquire = () => {
    const [loading, setLoading] = useState(false)

    const [userData, setUserData] = useState<any>(null);
    const { enquires } = useSelector((state: any) => state.EnquireSlice);
    const dispatch = useDispatch();
    const { toast, show } = useToast();

    const getEnquireHandle = async () => {
        try {
            setLoading(true);
            const request: any = await getEnquireApi();
            const response = await request.json();
            if (request.status === 200) {
                dispatch(getEnquire(response.getData));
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
        getEnquireHandle();
    }, [])


    return (
        <>
            <ConfirmDialog />
            <Toast ref={toast} />
            {
                loading ? <Loading /> : <>
                    <div className="page-header">
                        <h3 className="page-title">
                            Enquiry List
                        </h3>
                        <nav aria-label="breadcrumb">
                            <ol className="breadcrumb">
                                <li className="breadcrumb-item"><a href="#">Dashboard</a></li>
                                <li className="breadcrumb-item active" aria-current="page">Enquiry List</li>
                            </ol>
                        </nav>
                    </div>
                    <div className="row">
                        <div className="col-md-6 grid-margin stretch-card">
                            <div className="card">
                                <div className="card-body">
                                    <h4 className="card-title">Enquiry List</h4>
                                    <DataTable value={enquires} paginator rows={5} rowsPerPageOptions={[5, 10, 25, 50]} tableStyle={{ minWidth: '20rem' }}>

                                        <Column field="name" header="Name" style={{ width: '20%' }}></Column>
                                        <Column field="phone" header="Phone" style={{ width: '20%' }}></Column>
                                        <Column field="city" header="City" style={{ width: '20%' }}></Column>

                                        <Column header="Actions" style={{ width: '20%' }} body={(rowData: any) =>
                                            <>
                                                {/* <FaPenToSquare style={{ fontSize: 20, cursor: "pointer", marginRight: "10px", color: "#392C70" }} onClick={() => handleEdit(rowData)} /> */}

                                                <FaUpRightFromSquare style={{ fontSize: 20, cursor: "pointer", marginRight: "10px", color: "red" }} onClick={() => setUserData(rowData)} />
                                            </>
                                        }></Column>
                                    </DataTable>
                                </div>
                            </div>
                        </div>

                        {/* <div className="col-md-6 grid-margin stretch-card">
                            <div className="card">
                                <div className="card-body">
                                    <div className="col-12">
                                        {
                                            userData ? (<div className="tab-content tab-content-vertical">

                                                <button className="btn btn-outline-danger float-right" onClick={() => setUserData(null)}>
                                                    Close
                                                </button>

                                                <div
                                                    className="tab-pane fade active show"
                                                    id="contact-2"
                                                    role="tabpanel"
                                                    aria-labelledby="contact-tab-vertical"
                                                >
                                                    <h4>Contact us </h4>
                                                    <p>
                                                        <i className="fa fa-phone text-info" />
                                                        {userData?.name}
                                                    </p>
                                                    <p>
                                                        <i className="far fa-envelope-open text-success" />
                                                        {userData.email}
                                                    </p>
                                                    <p>
                                                        <i className="fa fa-phone text-info" />
                                                        {userData?.phone}
                                                    </p>
                                                   
                                                    <p>
                                                        <i className="far fa-envelope-open text-success" />
                                                        {userData.city}
                                                    </p>
                                                    <p>
                                                        <i className="far fa-envelope-open text-success" />
                                                        {userData.pin}
                                                    </p>
                                                    <p>
                                                        <i className="far fa-envelope-open text-success" />
                                                        {userData.gender}
                                                    </p>
                                                    <p>
                                                        <i className="far fa-envelope-open text-success" />
                                                        {userData.address}
                                                    </p>
                                                    <p>
                                                        <i className="far fa-envelope-open text-success" />
                                                        {userData.enquireType}
                                                    </p>
                                                </div>
                                            </div>) : <p>No enquire selected</p>
                                        }
                                    </div>
                                </div>
                            </div>
                        </div> */}
                        <div className="col-md-6 grid-margin stretch-card">
                            <div className="card">
                                <div className="card-body">
                                    <div className="col-12">
                                        {userData ? (
                                            <div className="card shadow-lg border-0">
                                                <div className="card-header d-flex justify-content-between align-items-center">
                                                    <h4 className="m-0">Contact Details</h4>
                                                    <button
                                                        className="btn btn-outline-danger"
                                                        onClick={() => setUserData(null)}
                                                    >
                                                        Close
                                                    </button>
                                                </div>
                                                <div className="card-body">
                                                    <div className="mb-3">
                                                        <i className="fa fa-user text-primary me-2"></i>
                                                        <strong>Name:</strong> {userData?.name}
                                                    </div>
                                                    <div className="mb-3">
                                                        <i className="fa fa-envelope text-success me-2"></i>
                                                        <strong>Email:</strong> {userData?.email}
                                                    </div>
                                                    <div className="mb-3">
                                                        <i className="fa fa-phone text-info me-2"></i>
                                                        <strong>Phone:</strong> {userData?.phone}
                                                    </div>
                                                    <div className="mb-3">
                                                        <i className="fa fa-map-marker text-warning me-2"></i>
                                                        <strong>City:</strong> {userData?.city}
                                                    </div>
                                                    <div className="mb-3">
                                                        <i className="fa fa-map-pin text-danger me-2"></i>
                                                        <strong>PIN:</strong> {userData?.pin}
                                                    </div>
                                                    <div className="mb-3">
                                                        <i className="fa fa-venus-mars text-secondary me-2"></i>
                                                        <strong>Gender:</strong> {userData?.gender}
                                                    </div>
                                                    <div className="mb-3">
                                                        <i className="fa fa-home text-info me-2"></i>
                                                        <strong>Address:</strong> {userData?.address}
                                                    </div>
                                                    <div className="mb-3">
                                                        <i className="fa fa-question-circle text-primary me-2"></i>
                                                        <strong>Enquiry Type:</strong> {userData?.enquireType}
                                                    </div>
                                                </div>
                                            </div>
                                        ) : (
                                            <div className="alert alert-warning text-center">
                                                <p>No enquiry selected</p>
                                            </div>
                                        )}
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

export default Enquire