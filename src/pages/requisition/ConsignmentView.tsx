import { useEffect, useState } from "react";
import { getRequisitionByIdApi } from "../../apis/requisition";
import { useParams } from "react-router";
import { useToast } from "../../hooks/useToast";
import { ConfirmDialog } from "primereact/confirmdialog";
import { Toast } from "primereact/toast";
import Loading from "../../components/Loading";

const ConsignmentView = () => {
  const [loading, setLoading] = useState(false);
  const [consignment, setConsignment] = useState<any>(null);

  const { requisitionId } = useParams();
  const { toast, show } = useToast();

  const getRequisitionByIdHandle = async () => {
    try {
      setLoading(true);
      const request: any = await getRequisitionByIdApi(requisitionId);
      const response = await request.json();
      if (request.status === 200) {
        setConsignment(response.getData[0]);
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
    getRequisitionByIdHandle();
  }, [requisitionId]);

  if (loading) return <div className="text-center my-5">Loading...</div>;
  if (!consignment) return <div className="text-center my-5">No data found</div>;

  return (
    <>
      <ConfirmDialog />
      <Toast ref={toast} />
      {loading ? (
        <Loading />
      ) : (
        <>
          <div className="container my-4">
            <h2 className="mb-4">Consignment Details</h2>

            {/* Bill Info */}
            <div className="card mb-3">
              <div className="card-header bg-primary text-white">Bill Information</div>
              <div className="card-body row">
                <div className="col-md-4"><strong>Bill No:</strong> {consignment.billNo}</div>
                <div className="col-md-4"><strong>Unique No:</strong> {consignment.uniqueNo}</div>
                <div className="col-md-4"><strong>Date:</strong> {new Date(consignment.requisitionDate).toLocaleDateString()}</div>
                <div className="col-md-4"><strong>Pickup Time:</strong> {consignment.pickupTime}</div>
                <div className="col-md-4"><strong>Status:</strong> {consignment.status}</div>
                <div className="col-md-4"><strong>SNIB Service:</strong> {consignment.snibService}</div>
              </div>
            </div>

            {/* Product List */}
            <div className="card mb-3">
              <div className="card-header bg-warning text-dark">Product Details</div>
              <div className="card-body">
                {(consignment.products || []).map((product: any, index: any) => (
                  <div key={product._id || index} className="row mb-3 border-bottom pb-2">
                    <div className="col-md-3"><strong>Type:</strong> {product.productType}</div>
                    <div className="col-md-3"><strong>Weight:</strong> {product.grossWeigth} {product.unit}</div>
                    <div className="col-md-3"><strong>Value:</strong> ₹{product.totalValue?.toLocaleString()}</div>
                  </div>
                ))}
                <p><strong>Net Weight:</strong> {consignment.netWeight} g</p>
                <p><strong>Description:</strong> {consignment.productDescription}</p>
              </div>
            </div>

            {/* Origin and Destination */}
            <div className="row mb-3">
              <div className="col-md-6">
                <div className="card">
                  <div className="card-header bg-info text-white">Origin</div>
                  <div className="card-body">
                    <p><strong>Name:</strong> {consignment.originFrom?.name}</p>
                    <p><strong>City:</strong> {consignment.originFrom?.city}</p>
                    <p><strong>Address:</strong> {consignment.originFrom?.address}</p>
                    <p><strong>Contact 1:</strong> {consignment.originFrom?.ap1Name} ({consignment.originFrom?.ap1Phone})</p>
                    <p><strong>Contact 2:</strong> {consignment.originFrom?.ap2Name} ({consignment.originFrom?.ap2Phone})</p>
                  </div>
                </div>
              </div>

              <div className="col-md-6">
                <div className="card">
                  <div className="card-header bg-success text-white">Destination</div>
                  <div className="card-body">
                    <p><strong>Name:</strong> {consignment.shippedTo?.name}</p>
                    <p><strong>City:</strong> {consignment.shippedTo?.city}</p>
                    <p><strong>Address:</strong> {consignment.shippedTo?.address}</p>
                    <p><strong>Contact 1:</strong> {consignment.shippedTo?.ap1Name} ({consignment.shippedTo?.ap1Phone})</p>
                    <p><strong>Contact 2:</strong> {consignment.shippedTo?.ap2Name} ({consignment.shippedTo?.ap2Phone})</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Route List */}
            <div className="card mb-3">
              <div className="card-header bg-secondary text-white">Delivery Route(s)</div>
              <div className="card-body">
                {(consignment.routeList || []).map((route: any, index: any) => (
                  <div key={route._id || index} className="mb-4 border-bottom pb-3">
                    <div className="row">
                      <div className="col-md-4"><strong>Vehicle No:</strong> {route.vehicleNo}</div>
                      <div className="col-md-4"><strong>Status:</strong> {route.status}</div>
                      <div className="col-md-4"><strong>Pickup Date:</strong> {route.pickupDate ? new Date(route.pickupDate).toLocaleDateString() : "-"}</div>
                      <div className="col-md-4"><strong>Drop-off Date:</strong> {route.dropOutDate ? new Date(route.dropOutDate).toLocaleDateString() : "-"}</div>
                    </div>

                    <div className="row mt-3">
                      <div className="col-md-6">
                        <p><strong>Pickup File:</strong></p>
                        {route.pickupFile && (
                          <a href={`${import.meta.env.VITE_SOCKET_URL}/${route.pickupFile}`} target="_blank" rel="noopener noreferrer">
                            <img
                              src={`${import.meta.env.VITE_SOCKET_URL}/${route.pickupFile}`}
                              alt="Pickup"
                              className="img-fluid rounded"
                              style={{ width: "150px", height: "150px", objectFit: "cover" }}
                            />
                          </a>
                        )}
                      </div>
                      <div className="col-md-6">
                        <p><strong>Drop-off File:</strong></p>
                        {route.dropOffFile && (
                          <a href={`${import.meta.env.VITE_SOCKET_URL}/${route.dropOffFile}`} target="_blank" rel="noopener noreferrer">
                            <img
                              src={`${import.meta.env.VITE_SOCKET_URL}/${route.dropOffFile}`}
                              alt="Drop-off"
                              className="img-fluid rounded"
                              style={{ width: "150px", height: "150px", objectFit: "cover" }}
                            />
                          </a>
                        )}
                      </div>
                    </div>

                  </div>
                ))}
              </div>
            </div>

            {/* Insurance & Misc */}
            <div className="card mb-3">
              <div className="card-header bg-dark text-white">Insurance & Other Info</div>
              <div className="card-body">
                <p><strong>Insurance:</strong> {consignment.insuranceDetail}</p>
                <p><strong>eWay Bill:</strong> {consignment.eWayBill}</p>
                <p><strong>Voucher:</strong> {consignment.voucherNumber}</p>
                <p><strong>Additional Info:</strong> {consignment.additionalInfo}</p>
                <p><strong>Other Info:</strong> {consignment.othersInfo}</p>
              </div>
            </div>
          </div>
        </>
      )
      }
    </>
  );
}

export default ConsignmentView;
