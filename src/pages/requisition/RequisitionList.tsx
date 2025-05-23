import React, { useEffect, useState } from "react";
import { DataTable } from "primereact/datatable";
import { Column } from "primereact/column";
import { getRequisitionApi } from "../../apis/requisition";
import { FaCheck, FaCodePullRequest, FaEye, FaGear, FaList, FaMoneyBillTransfer, FaPenToSquare, FaPersonBiking, FaPersonShelter, FaPlus, FaRegTrashCan, FaXmark } from "react-icons/fa6"
const RequisitionList = () => {
    const [requisitions, setRequisitions] = useState([]);

    const getRequisitionHandle = async () => {
        try {
            const request: any = await getRequisitionApi();
            const response = await request.json();

            if (request.status === 200) {
                setRequisitions(response.getData);
            } else {
                // Optionally show a message or handle error
                console.warn("Failed to fetch requisitions:", response.message);
            }
        } catch (error: any) {
            // Optionally show an error message
            console.error("Error fetching requisitions:", error.message);
        }
    };
    // Date formatter (e.g., "May 23, 2025")
    const formatDate = (dateString: string) => {
        const date = new Date(dateString);
        return new Intl.DateTimeFormat("en-US", {
            year: "numeric",
            month: "short",
            day: "2-digit"
        }).format(date);
    };

    useEffect(() => {
        getRequisitionHandle();
    }, []);

    return (
        <>
            <div className="page-header">
                <h3 className="page-title">Requisitions</h3>
                <nav aria-label="breadcrumb">
                    <ol className="breadcrumb">
                        <li className="breadcrumb-item"><a href="#">Dashboard</a></li>
                        <li className="breadcrumb-item active" aria-current="page">Requisition</li>
                    </ol>
                </nav>
            </div>

            <div className="col-md-12 grid-margin stretch-card">
                <div className="card">
                    <div className="card-body">
                        <h4 className="card-title">All Requisitions</h4>
                        <DataTable
                            value={requisitions}
                            paginator
                            rows={5}
                            rowsPerPageOptions={[5, 10, 25, 50]}
                            tableStyle={{ minWidth: '50rem' }}
                        >
                            <Column field="billNo" header="Bill No" style={{ width: '30%' }} />
                            <Column field="uniqueNo" header="Unique No" style={{ width: '30%' }} />
                            <Column
                                header="Requisition Date"
                                style={{ width: '20%' }}
                                body={(rowData: any) => formatDate(rowData.requisitionDate)}
                            />

                            <Column field="shippedTo.name" header="Shipped To " style={{ width: '20%' }} />
                            <Column field="originFrom.address" header="Origin From  " style={{ width: '30%' }} />
                              <Column header="Status" style={{ width: '10%' }} body={(row) => (<>
                                                                    {
                                                                        <div className="btn-group">
                                                                            {
                                                                                row.status == 'delivered' ? (<button type="button" className="btn btn-success">
                                                                                    Delivered
                                                                                </button>) : row.status == 'received' ? (<button type="button" className="btn btn-success">
                                                                                    Received
                                                                                </button>) : row.status == 'selected' ? (<button type="button" className="btn btn-info">
                                                                                    Selected
                                                                                </button>) : row.status == 'processing' ? (<button type="button" className="btn btn-primary">
                                                                                    Processed
                                                                                </button>) : row.status == 'dispatch' ? (<button type="button" className="btn btn-primary">
                                                                                    Dispatched
                                                                                </button>) : row.status == 'rejected' ? (<button type="button" className="btn btn-danger">
                                                                                    Rejected
                                                                                </button>) : (<button type="button" className="btn btn-warning">
                                                                                    Pending
                                                                                </button>)
                                                                            }
                                                                            {
                                                                                row.status != 'delivered' && row.status != 'rejected' && row.status != 'received' ? (
                                                                                    <button
                                                                                        type="button"
                                                                                        className="btn btn-outline dropdown-toggle dropdown-toggle-split"
                                                                                        id="dropdownMenuSplitButton3"
                                                                                        data-toggle="dropdown"
                                                                                        aria-haspopup="true"
                                                                                        aria-expanded="false"
                                                                                    >
                                                                                        <span className="sr-only">Toggle Dropdown</span>
                                                                                    </button>
                                                                                ) : null
                                                                            }
                                                                            <div
                                                                                className="dropdown-menu"
                                                                                aria-labelledby="dropdownMenuSplitButton3"
                                                                                x-placement="bottom-start"
                                                                                style={{
                                                                                    position: "absolute",
                                                                                    transform: "translate3d(103px, 37px, 0px)",
                                                                                    top: 0,
                                                                                    left: 0,
                                                                                    willChange: "transform"
                                                                                }}
                                                                            >
                                                                                <a className={row.status == 'delivered' || row.status == 'received' || row.status == 'dispatch' || row.status == 'processing' || row.status == 'selected' ? 'dropdown-item btn disabled' : 'dropdown-item btn'}  >
                                                                                    <FaCheck /> Selected
                                                                                </a>

                                                                                {/* <a className={row.status == 'delivered' || row.status == 'received' || row.status == 'dispatch' || row.status == 'processing' || row.status == 'rejected' || row.status == 'selected' ? 'dropdown-item btn disabled' : 'dropdown-item btn'} onClick={() => statusVendorProposalHandle(row._id, 'rejected')}>
                                                                                    <FaXmark /> Rejected
                                                                                </a> */}

                                                                                <a className={row.status == 'delivered' || row.status == 'dispatch' || row.status == 'received' || row.status == 'processing' ? 'dropdown-item btn disabled' : 'dropdown-item btn'}  >
                                                                                    <FaGear /> Processed
                                                                                </a>

                                                                                <a className={row.status == 'delivered' || row.status == 'received' || row.status == 'dispatch' ? 'dropdown-item btn disabled' : 'dropdown-item btn'}  >
                                                                                    <FaPersonBiking /> Dispatched
                                                                                </a>

                                                                                <a className={row.status == 'delivered' || row.status == 'received' ? 'dropdown-item btn disabled' : 'dropdown-item btn'}  >
                                                                                    <FaPersonShelter /> Delivered
                                                                                </a>
                                                                            </div>
                                                                        </div>
                                                                    }
                                                                </>)} />
                        </DataTable>
                    </div>
                </div>
            </div>
        </>
    );
};

export default RequisitionList;
