import { ConfirmDialog } from "primereact/confirmdialog";
import { Toast } from "primereact/toast";
import { useEffect, useState } from "react";
import Loading from "../../components/Loading";
import { useToast } from "../../hooks/useToast";
import { getAuditLogApi } from "../../apis/AuditLog";
import useDateFormat from "../../hooks/useDateFormat";

const TransactionReport = () => {
  const [loading, setLoading] = useState(false);
  const [logs, setLogs] = useState<any[]>([]);
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');

  // @ts-ignore
  const { toast, show } = useToast();
  const { formatDate } = useDateFormat();

  useEffect(() => {
    const fetchLogs = async () => {
      setLoading(true);
      try {
        const response = await getAuditLogApi();
        setLogs(response.getData || []);
      } catch (error) {
        console.error('Error fetching audit logs:', error);

      } finally {
        setLoading(false);
      }
    };

    fetchLogs();
  }, []);

  // Filter logs only if both dates are selected
  const filteredLogs =
    startDate && endDate
      ? logs.filter(log => {
        const logDate = new Date(log.createdAt);
        const start = new Date(startDate);
        const end = new Date(endDate);
        // Include logs from start to end date inclusive
        return logDate >= start && logDate <= end;
      })
      : [];

  return (
    <>
      <ConfirmDialog />
      <Toast ref={toast} />
      {loading ? (
        <Loading />
      ) : (
        <>
          <div className="page-header">
            <h3 className="page-title">
              Activity Log Report
            </h3>
            <nav aria-label="breadcrumb">
              <ol className="breadcrumb">
                <li className="breadcrumb-item"><a href="#">Dashboard</a></li>
                <li className="breadcrumb-item active" aria-current="page">Activity Log Report</li>
              </ol>
            </nav>
          </div>

          <div className="row">
            <div className="col-12 grid-margin stretch-card">
              <div className="card">
                <div className="card-body">

                  {/* Date Filters */}
                  <div className="row mb-4">
                    <div className="col-md-6">
                      <div className="form-group">
                        <label>From Date</label>
                        <input
                          type="date"
                          className="form-control"
                          value={startDate}
                          onChange={(e) => setStartDate(e.target.value)}
                        />
                      </div>
                    </div>
                    <div className="col-md-6">
                      <div className="form-group">
                        <label>To Date</label>
                        <input
                          type="date"
                          className="form-control"
                          value={endDate}
                          onChange={(e) => setEndDate(e.target.value)}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Audit Log Table */}
                  <div className="table-responsive">
                    <table className="table table-bordered">
                      <thead>
                        <tr>
                          <th>#</th>
                          <th>Title</th>
                          <th>Description</th>
                          <th>Action</th>
                          <th>Action By</th>
                          <th>IP Address</th>
                          <th>Date</th>
                        </tr>
                      </thead>
                      <tbody>
                        {filteredLogs.length > 0 ? (
                          filteredLogs.map((log, i) => (
                            <tr key={log._id}>
                              <td>{i + 1}</td>
                              <td>{log.title}</td>
                              <td>{log.description}</td>
                              <td>{log.action}</td>
                              <td>{log.actionBy?.name || '-'}</td>
                              <td>{log.ipAddress}</td>
                              <td>{formatDate(log.createdAt)}</td>
                            </tr>
                          ))
                        ) : (
                          startDate && endDate && (
                            <tr>
                              <td colSpan={7} className="text-center">
                                No logs found for the selected date range.
                              </td>
                            </tr>
                          )
                        )}
                      </tbody>
                    </table>
                  </div>

                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </>
  );
};

export default TransactionReport;
