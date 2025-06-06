import { Dialog } from "primereact/dialog";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getRequisitionApi, getRequisitionLogApi } from "../../apis/requisition";
import { getRequisition } from "../../redux/slices/RequisitionSlice";
import { Toast } from "primereact/toast";
import { useToast } from "../../hooks/useToast";
import useDateFormat from "../../hooks/useDateFormat";

const AdminDashboard = () => {
  const [visible, setVisible] = useState(false);
  const [requisitionId, setRequisitionId] = useState<any>(null);
  const [requisition, setRequisition] = useState<any>([]);

  const { requisitions, isFetchRequisition } = useSelector((state: any) => state.RequisitionSlice);

  const dispatch = useDispatch();
  const { toast, show } = useToast();
  const { formatDateTime } = useDateFormat();


  const getRequisitionByIdHandle = async () => {
    try {
      const request: any = await getRequisitionLogApi(requisitionId);
      const response = await request.json();

      if (request.status === 200) {
        setRequisition(response.getData);
      } else {
        show("info", "Sorry!", response.message);
      }
    } catch (error: any) {
      show("error", "Sorry!", error.message);
    }
  };

  const getRequisitionHandle = async () => {
    try {
      const request: any = await getRequisitionApi();
      const response = await request.json();
      if (request.status === 200) {
        dispatch(getRequisition(response.getData));
      } else {
        show("info", "Sorry!", response.message);
      }
    } catch (error: any) {
      show("error", "Sorry!", error.message);
    }
  }

  useEffect(() => {
    ; requisitionId && getRequisitionByIdHandle();
  }, [requisitionId])


  useEffect(() => {
    if (isFetchRequisition === false) {
      getRequisitionHandle();
    }
  }, []);

  return (
    <>
      <Toast ref={toast} />
      <div className="row">
        <div className="col-md-8 grid-margin stretch-card">
          <div className="card">
            <div className="card-body">
              <h4 className="card-title">
                <i className="fas fa-table" />
                Sales Data
              </h4>
              <div className="table-responsive">
                <table className="table">
                  <thead>
                    <tr>
                      <th>Customer</th>
                      <th>Item code</th>
                      <th>Orders</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {
                      requisitions.map((item: any) => (
                        <tr onClick={() => { setRequisitionId(item._id); setVisible(true) }} key={item._id}>
                          <td className="font-weight-bold">{item.billNo}</td>
                          <td className="text-muted">{item.originFrom.name}</td>
                          <td className="text-muted">{item.shippedTo.name}</td>
                          <td>
                            <label className="badge badge-success badge-pill">
                              {item.status}
                            </label>
                          </td>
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

      <Dialog header={`Delivery Update of ${requisition[0]?.requisition?.billNo}`} visible={visible} onHide={() => { if (!visible) return; setVisible(false); }}
        style={{ width: '35vw', height: 'auto' }} breakpoints={{ '960px': '75vw', '641px': '100vw' }} position='top' draggable={false}>
        <div className="row">
          <div className="timeline">

            {requisition.map((item: any, index: any) => {
              return (
                index % 2 === 0 ? (
                  <div className="timeline-wrapper timeline-wrapper-warning" key={index}>
                    <div className="timeline-badge" />
                    <div className="timeline-panel">
                      <div className="timeline-body">
                        <p>{item.title}</p>
                      </div>
                      <div className="timeline-footer d-flex align-items-center">
                        <span className="ml-auto font-weight-bold">{formatDateTime(item.createdAt)}</span>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="timeline-wrapper timeline-inverted timeline-wrapper-danger" key={index}>
                    <div className="timeline-badge" />
                    <div className="timeline-panel">
                      <div className="timeline-body">
                        <p>{item.title}</p>
                      </div>
                      <div className="timeline-footer d-flex align-items-center">
                        <span className="ml-auto font-weight-bold">{formatDateTime(item.createdAt)}</span>
                      </div>
                    </div>
                  </div>
                )
              );
            })}

          </div>
        </div>
      </Dialog>
    </>
  )
}

export default AdminDashboard