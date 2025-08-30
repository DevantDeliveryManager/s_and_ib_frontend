import { Dialog } from "primereact/dialog";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getLiveLocationAllApi, getLiveLocationApi, getRequisitionApi, getRequisitionLogApi } from "../../apis/requisition";
import { getRequisition } from "../../redux/slices/RequisitionSlice";
import { Toast } from "primereact/toast";
import { useToast } from "../../hooks/useToast";
import useDateFormat from "../../hooks/useDateFormat";
import { Chart } from "primereact/chart";
import MapView from "../MapView";
import { FaLocationDot } from "react-icons/fa6";
import VehicleCard from "./VehicleCard";
import usePermissionCheck from "../../hooks/usePermissionCheck";

const AdminDashboard = () => {
  const [visible, setVisible] = useState(false);
  const [visibleMap, setVisibleMap] = useState(false);
  const [requisitionId, setRequisitionId] = useState<any>(null);
  const [requisition, setRequisition] = useState<any>([]);
  const [currentLocation, setCurrentLocation] = useState<any>(null)
  // @ts-ignore
  const [liveLocation, setLiveLocation] = useState([]);

  const [chartData, setChartData] = useState({});
  const [chartOptions, setChartOptions] = useState({});

  const { requisitions, isFetchRequisition } = useSelector((state: any) => state.RequisitionSlice);

  const dispatch = useDispatch();
  const { toast, show } = useToast();
  const { formatDateTime } = useDateFormat();
  const checkPermission = usePermissionCheck();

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

  const getLiveLocationHandle = async () => {
    try {
      const request: any = await getLiveLocationApi(requisitionId);
      const response = await request.json();

      if (request.status === 200) {
        console.log(response);
        setCurrentLocation({ longitude: response.liveLocation.longitude, latitude: response.liveLocation.latitude })
        setVisible(false);
        setVisibleMap(true);
        // setRequisition(response.getData);
      } else {
        show("info", "Sorry!", response.message);
      }
    } catch (error: any) {
      show("error", "Sorry!", error.message);
    }
  };

  const getLiveLocationAllHandle = async () => {
    try {
      const request: any = await getLiveLocationAllApi();
      const response = await request.json();

      if (request.status === 200) {
        setLiveLocation(response.liveLocation)
      } else {
        show("info", "Sorry!", response.message);
      }
    } catch (error: any) {
      show("error", "Sorry!", error.message);
    }
  };

  // setInterval(() => {
  //   getLiveLocationAllHandle();
  // }, 5000);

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

    getLiveLocationAllHandle();

    setInterval(() => {
      getLiveLocationAllHandle();
    }, 30000);
  }, []);

  useEffect(() => {
    const pending = requisitions.filter((x: any) => x.status === 'pending').length;
    const inTransit = requisitions.filter((x: any) => x.status === 'shipped').length;
    const complete = requisitions.filter((x: any) => x.status === 'delivered').length;

    const documentStyle = getComputedStyle(document.documentElement);
    const data = {
      labels: ['Pending', 'In Transit', 'Complete'],
      datasets: [
        {
          data: [pending, inTransit, complete],
          backgroundColor: [
            documentStyle.getPropertyValue('--yellow-500'),
            documentStyle.getPropertyValue('--blue-500'),
            documentStyle.getPropertyValue('--green-500')
          ],
          hoverBackgroundColor: [
            documentStyle.getPropertyValue('--yellow-400'),
            documentStyle.getPropertyValue('--blue-400'),
            documentStyle.getPropertyValue('--green-400')
          ]
        }
      ]
    }
    const options = {
      plugins: {
        legend: {
          labels: {
            usePointStyle: true
          }
        }
      }
    };

    setChartData(data);
    setChartOptions(options);
  }, [requisitions]);


  return (
    <>
      <Toast ref={toast} />

      {
        checkPermission('dashboard_data') &&
        <div className="row">
          <div className="col-md-4 grid-margin stretch-card">
            <div className="card flex justify-content-center">
              <Chart type="pie" data={chartData} options={chartOptions} className="w-full md:w-30rem" />
            </div>
          </div>

          <div className="col-md-8 grid-margin stretch-card">
            <div className="card">
              <div className="card-body">
                {/* <h4 className="card-title">
                <i className="fas fa-table" />
                Consignments Update
              </h4> */}
                <div className="table-responsive" style={{ maxHeight: '40vh', overflow: 'auto' }}>
                  <table className="table table-hover align-middle table-striped">
                    <thead className="table-light">
                      <tr>
                        <th scope="col">Bill No.</th>
                        <th scope="col">Origin From</th>
                        <th scope="col">Shipped To</th>
                        <th scope="col">Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {requisitions.slice(0, 20).map((item: any) => (
                        <tr
                          key={item._id}
                          onClick={() => {
                            setRequisitionId(item._id);
                            setVisible(true);
                          }}
                          style={{ cursor: 'pointer', transition: 'background-color 0.2s' }}
                          className="table-row"
                        >
                          <td className="fw-semibold">{item.billNo}</td>
                          <td className="text-muted">{item.originFrom?.name || '-'}</td>
                          <td className="text-muted">{item.shippedTo?.name || '-'}</td>
                          <td>
                            <span
                              className={`badge rounded-pill px-3 py-2 text-uppercase ${item.status === 'delivered'
                                ? 'bg-success text-white'
                                : item.status === 'shipped'
                                  ? 'bg-info text-white'
                                  : item.status === 'cancel'
                                    ? 'bg-danger text-white'
                                    : 'bg-warning text-white'
                                }`}
                            >
                              {item.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </div>
      }

      {/* {
        checkPermission('live_tracking') && (
          liveLocation.length > 0
            ? liveLocation.map((x: any) => <VehicleCard vehicle={x} key={x._id} />)
            : <h4 className="text-center">No shipments are active right now.</h4>
        )
      } */}


      {checkPermission("live_tracking") ? (
        Array.isArray(liveLocation) && liveLocation.length > 0 ? (
          liveLocation
            .filter((x: any) => x) // remove null/undefined
            .map((x: any) => <VehicleCard vehicle={x} key={x?._id || Math.random()} />)
        ) : (
          <h4 className="text-center">No shipments are active right now.</h4>
        )
      ) : null}



      <Dialog header={`Delivery Update of ${requisition[0]?.requisition?.billNo}`} visible={visible} onHide={() => { if (!visible) return; setVisible(false); }}
        style={{ width: '35vw', height: 'auto' }} breakpoints={{ '960px': '75vw', '641px': '100vw' }} position='top' draggable={false}>

        {
          requisition[0]?.requisition?.status == 'shipped' &&
          <div className="row d-flex justify-content-end">
            <button className="btn btn-success my-2" onClick={getLiveLocationHandle}><FaLocationDot /> view in map</button>
          </div>
        }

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

      <Dialog header={`Delivery Update of ${requisition[0]?.requisition?.billNo}`} visible={visibleMap} onHide={() => { if (!visibleMap) return; setVisibleMap(false); }}
        style={{ width: '35vw', height: 'auto' }} breakpoints={{ '960px': '75vw', '641px': '100vw' }} position='top' draggable={false}>
        <div className="row">
          {
            currentLocation ? (<MapView lat={currentLocation.latitude} lng={currentLocation.longitude} />) : <p>No data found</p>
          }

        </div>
      </Dialog>
    </>
  )
}

export default AdminDashboard