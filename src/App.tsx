import AdminDashboard from "./components/Dashboard/AdminDashboard"
import MapView from "./components/MapView"

function App() {

  return (
    <>
      <div className="page-header">
        <h3 className="page-title">Dashboard</h3>
      </div>

      <AdminDashboard />
      
      {/* <div className="row">
                <div className="col-md-6 grid-margin stretch-card">
                  <div className="card">
                    <div className="card-body">
                      <h4 className="card-title">
                        <i className="fas fa-gift" />
                        Orders
                      </h4>
                      <canvas id="orders-chart" />
                      <div id="orders-chart-legend" className="orders-chart-legend" />
                    </div>
                  </div>
                </div>
                <div className="col-md-6 grid-margin stretch-card">
                  <div className="card">
                    <div className="card-body">
                      <h4 className="card-title">
                        <i className="fas fa-chart-line" />
                        Sales
                      </h4>
                      <h2 className="mb-5">
                        56000{" "}
                        <span className="text-muted h4 font-weight-normal">
                          Sales
                        </span>
                      </h2>
                      <canvas id="sales-chart" />
                    </div>
                  </div>
                </div>
              </div> */}

      <div className="row">
        {/* <div className="col-md-4 grid-margin stretch-card">
              <div className="card">
                <div className="card-body d-flex flex-column">
                  <h4 className="card-title">
                    <i className="fas fa-chart-pie" />
                    Sales status
                  </h4>
                  <div className="flex-grow-1 d-flex flex-column justify-content-between">
                    <canvas id="sales-status-chart" className="mt-3" />
                    <div className="pt-4">
                      <div
                        id="sales-status-chart-legend"
                        className="sales-status-chart-legend"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div> */}
        {/* <div className="col-md-4 grid-margin stretch-card">
          <div className="card">
            <div className="card-body">
              <h4 className="card-title">
                <i className="far fa-futbol" />
                Activity
              </h4>
              <ul className="solid-bullet-list">
                <li>
                  <h5>
                    4 people shared a post
                    <span className="float-right text-muted font-weight-normal small">
                      8:30 AM
                    </span>
                  </h5>
                  <p className="text-muted">It was an awesome work!</p>
                  <div className="image-layers">
                    <div className="img-sm profile-image-text bg-warning rounded-circle image-layer-item">
                      M
                    </div>
                    <img
                      className="img-sm rounded-circle image-layer-item"
                      src="../src/assets/images/faces/face3.jpg"
                      alt="profile"
                    />
                    <img
                      className="img-sm rounded-circle image-layer-item"
                      src="../src/assets/images/faces/face5.jpg"
                      alt="profile"
                    />
                    <img
                      className="img-sm rounded-circle image-layer-item"
                      src="../src/assets/images/faces/face8.jpg"
                      alt="profile"
                    />
                  </div>
                </li>
                <li>
                  <h5>
                    Stella posted in a group
                    <span className="float-right text-muted font-weight-normal small">
                      11:40 AM
                    </span>
                  </h5>
                  <p className="text-muted">The team has done a great job</p>
                </li>
                <li>
                  <h5>
                    Dobrick posted in material
                    <span className="float-right text-muted font-weight-normal small">
                      4:30 PM
                    </span>
                  </h5>
                  <p className="text-muted">Great work. Keep it up!</p>
                </li>
              </ul>
              <div className="border-top pt-3">
                <div className="d-flex justify-content-between">
                  <button className="btn btn-outline-dark">More</button>
                  <button className="btn btn-primary btn-icon-text">
                    Add new task
                    <i className="btn-icon-append fas fa-plus" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div> */}
        {/* <div className="col-md-4 grid-margin stretch-card">
              <div className="card">
                <div className="card-body d-flex flex-column">
                  <h4 className="card-title">
                    <i className="fas fa-tachometer-alt" />
                    Daily Sales
                  </h4>
                  <p className="card-description">
                    Daily sales for the past one month
                  </p>
                  <div className="flex-grow-1 d-flex flex-column justify-content-between">
                    <canvas
                      id="daily-sales-chart"
                      className="mt-3 mb-3 mb-md-0"
                    />
                    <div
                      id="daily-sales-chart-legend"
                      className="daily-sales-chart-legend pt-4 border-top"
                    />
                  </div>
                </div>
              </div>
            </div> */}

        {/* <div className="col-8 grid-margin">
          <div className="card">
            <div className="card-body">
              <h4 className="card-title">
                <i className="fas fa-envelope" />
                Inbox(31)
              </h4>
              <div className="table-responsive">
                <table className="table">
                  <tbody>
                    <tr>
                      <td>
                        <div className="form-check">
                          <label className="form-check-label">
                            <input
                              type="checkbox"
                              className="form-check-input"
                            />
                          </label>
                        </div>
                      </td>
                      <td className="py-1">
                        <img
                          src="../src/assets/images/faces/face13.jpg"
                          alt="profile"
                          className="img-sm rounded-circle"
                        />
                      </td>
                      <td className="font-weight-bold">Andrew Bowen</td>
                      <td>
                        <label className="badge badge-light badge-pill">
                          Development
                        </label>
                      </td>
                      <td>The required fields are added in the database</td>
                      <td>
                        <i className="fas fa-ellipsis-v" />
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <div className="form-check">
                          <label className="form-check-label">
                            <input
                              type="checkbox"
                              className="form-check-input"
                            />
                          </label>
                        </div>
                      </td>
                      <td className="py-1">
                        <img
                          src="../src/assets/images/faces/face2.jpg"
                          alt="profile"
                          className="img-sm rounded-circle"
                        />
                      </td>
                      <td className="font-weight-bold">Mae Saunders</td>
                      <td>
                        <label className="badge badge-light badge-pill">
                          Development
                        </label>
                      </td>
                      <td>The application will be completed by tomorrow</td>
                      <td>
                        <i className="fas fa-ellipsis-v" />
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <div className="form-check">
                          <label className="form-check-label">
                            <input
                              type="checkbox"
                              className="form-check-input"
                            />
                          </label>
                        </div>
                      </td>
                      <td className="py-1">
                        <div className="img-sm rounded-circle bg-warning profile-image-text">
                          M
                        </div>
                      </td>
                      <td className="font-weight-bold">Manuel Yates</td>
                      <td>
                        <label className="badge badge-light badge-pill">
                          Design
                        </label>
                      </td>
                      <td>The new design is uploaded in zeplin</td>
                      <td>
                        <i className="fas fa-ellipsis-v" />
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <div className="form-check">
                          <label className="form-check-label">
                            <input
                              type="checkbox"
                              className="form-check-input"
                            />
                          </label>
                        </div>
                      </td>
                      <td className="font-weight-bold">
                        Marguerite Phillips
                      </td>
                      <td>
                        <label className="badge badge-light badge-pill">
                          Development
                        </label>
                      </td>
                      <td>Please send me the latest requirements</td>
                      <td>
                        <i className="fas fa-ellipsis-v" />
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <div className="form-check">
                          <label className="form-check-label">
                            <input
                              type="checkbox"
                              className="form-check-input"
                            />
                          </label>
                        </div>
                      </td>
                      <td className="py-1">
                        <div className="img-sm rounded-circle bg-info profile-image-text">
                          C
                        </div>
                      </td>
                      <td className="font-weight-bold">Clifford Wilson</td>
                      <td>
                        <label className="badge badge-light badge-pill">
                          Testing
                        </label>
                      </td>
                      <td>The issues are documented in the shared sheet</td>
                      <td>
                        <i className="fas fa-ellipsis-v" />
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div> */}
      </div>


      {/* <div className="row">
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
                    <tr>
                      <td className="font-weight-bold">Clifford Wilson</td>
                      <td className="text-muted">PT613</td>
                      <td>350</td>
                      <td>
                        <label className="badge badge-success badge-pill">
                          Dispatched
                        </label>
                      </td>
                    </tr>
                    <tr>
                      <td className="font-weight-bold">Mary Payne</td>
                      <td className="text-muted">ST456</td>
                      <td>520</td>
                      <td>
                        <label className="badge badge-warning badge-pill">
                          Processing
                        </label>
                      </td>
                    </tr>
                    <tr>
                      <td className="font-weight-bold">Adelaide Blake</td>
                      <td className="text-muted">CS789</td>
                      <td>830</td>
                      <td>
                        <label className="badge badge-danger badge-pill">
                          Failed
                        </label>
                      </td>
                    </tr>
                    <tr>
                      <td className="font-weight-bold">Adeline King</td>
                      <td className="text-muted">LP908</td>
                      <td>579</td>
                      <td>
                        <label className="badge badge-primary badge-pill">
                          Delivered
                        </label>
                      </td>
                    </tr>
                    <tr>
                      <td className="font-weight-bold">Bertie Robbins</td>
                      <td className="text-muted">HF675</td>
                      <td>790</td>
                      <td>
                        <label className="badge badge-info badge-pill">
                          On Hold
                        </label>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
        <div className="col-md-4 grid-margin stretch-card">
          <div className="card">
            <div className="card-body">
              <h4 className="card-title">
                <i className="fas fa-calendar-alt" />
                Calendar
              </h4>
              <div id="inline-datepicker-example" className="datepicker" />
            </div>
          </div>
        </div>
      </div> */}
      {/* <div className="row">
        <div className="col-md-7 grid-margin stretch-card">
          <div className="card">
            <div className="card-body">
              <h4 className="card-title">
                <i className="fas fa-thumbtack" />
                Todo
              </h4>
              <div className="add-items d-flex">
                <input
                  type="text"
                  className="form-control todo-list-input"
                  placeholder="What do you need to do today?"
                />
                <button
                  className="add btn btn-primary font-weight-bold todo-list-add-btn"
                  id="add-task"
                >
                  Add
                </button>
              </div>
              <div className="list-wrapper">
                <ul className="d-flex flex-column-reverse todo-list">
                  <li>
                    <div className="form-check">
                      <label className="form-check-label">
                        <input className="checkbox" type="checkbox" />
                        Meeting with Alisa
                      </label>
                    </div>
                    <i className="remove fa fa-times-circle" />
                  </li>
                  <li className="completed">
                    <div className="form-check">
                      <label className="form-check-label">
                        <input
                          className="checkbox"
                          type="checkbox"
                          defaultChecked=""
                        />
                        Call John
                      </label>
                    </div>
                    <i className="remove fa fa-times-circle" />
                  </li>
                  <li>
                    <div className="form-check">
                      <label className="form-check-label">
                        <input className="checkbox" type="checkbox" />
                        Create invoice
                      </label>
                    </div>
                    <i className="remove fa fa-times-circle" />
                  </li>
                  <li>
                    <div className="form-check">
                      <label className="form-check-label">
                        <input className="checkbox" type="checkbox" />
                        Print Statements
                      </label>
                    </div>
                    <i className="remove fa fa-times-circle" />
                  </li>
                  <li className="completed">
                    <div className="form-check">
                      <label className="form-check-label">
                        <input
                          className="checkbox"
                          type="checkbox"
                          defaultChecked=""
                        />
                        Prepare for presentation
                      </label>
                    </div>
                    <i className="remove fa fa-times-circle" />
                  </li>
                  <li>
                    <div className="form-check">
                      <label className="form-check-label">
                        <input className="checkbox" type="checkbox" />
                        Pick up kids from school
                      </label>
                    </div>
                    <i className="remove fa fa-times-circle" />
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
        <div className="col-md-5 grid-margin stretch-card">
          <div className="card">
            <div className="card-body">
              <h4 className="card-title">
                <i className="fas fa-rocket" />
                Projects
              </h4>
              <div className="table-responsive">
                <table className="table">
                  <thead>
                    <tr>
                      <th>Assigned to</th>
                      <th>Project name</th>
                      <th>Priority</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="py-1">
                        <img
                          src="../src/assets/images/faces/face1.jpg"
                          alt="profile"
                          className="img-sm rounded-circle"
                        />
                      </td>
                      <td>South Shyanne</td>
                      <td>
                        <label className="badge badge-warning badge-pill">
                          Medium
                        </label>
                      </td>
                    </tr>
                    <tr>
                      <td className="py-1">
                        <img
                          src="../src/assets/images/faces/face2.jpg"
                          alt="profile"
                          className="img-sm rounded-circle"
                        />
                      </td>
                      <td>New Trystan</td>
                      <td>
                        <label className="badge badge-danger badge-pill">
                          High
                        </label>
                      </td>
                    </tr>
                    <tr>
                      <td className="py-1">
                        <img
                          src="../src/assets/images/faces/face3.jpg"
                          alt="profile"
                          className="img-sm rounded-circle"
                        />
                      </td>
                      <td>East Helga</td>
                      <td>
                        <label className="badge badge-success badge-pill">
                          Low
                        </label>
                      </td>
                    </tr>
                    <tr>
                      <td className="py-1">
                        <img
                          src="../src/assets/images/faces/face4.jpg"
                          alt="profile"
                          className="img-sm rounded-circle"
                        />
                      </td>
                      <td>Omerbury</td>
                      <td>
                        <label className="badge badge-warning badge-pill">
                          Medium
                        </label>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div> */}
    </>
  )
}

export default App
