import { ConfirmDialog } from "primereact/confirmdialog"
import { Toast } from "primereact/toast"
import { useEffect, useState } from "react"
import Loading from "../../components/Loading"
import { useToast } from "../../hooks/useToast"
import { getBasicSettingApi, saveBasicSettingApi } from "../../apis/settings"
import { useDispatch, useSelector } from "react-redux"
import { getSettings, saveSettings } from "../../redux/slices/AuthSlice"


const Settings = () => {
    const [loading, setLoading] = useState(false);

    const [companyName, setCompanyName] = useState<any>('');
    const [companyAddress, setCompanyAddress] = useState<any>('');

    const [maxDiscountRetail, setMaxDiscountRetail] = useState<any>('');
    const [maxDiscountWholesale, setMaxDiscountWholesale] = useState<any>('');

    const { settings } = useSelector((state: any) => state.AuthSlice);

    const { toast, show } = useToast();
    const dispatch = useDispatch();



    const saveBasicSaettings = async (e: any, key: String, value: String) => {
        e.preventDefault();
        try {
            setLoading(true);
            const request: any = await saveBasicSettingApi({ key: key, value: value, group: 'erp' });
            const response = await request.json();
            if (request.status === 200) {
                dispatch(saveSettings(response.saveData));
                show("success", "Done", response.message);
            } else {
                show("info", "Sorry!", response.message);
            }
        } catch (error: any) {
            show("error", "Sorry!", error.message);
        } finally {
            setLoading(false);
        }
    }

    const getBasicSetting = async () => {
        try {
            setLoading(true);
            const request: any = await getBasicSettingApi();
            const response = await request.json();
            if (request.status === 200) {
                dispatch(getSettings(response.getData));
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
        if (settings.length > 0) {
            settings.map((setting: any) => {
                switch (setting.key) {
                    case "maxDiscountRetail":
                        setMaxDiscountRetail(setting.value);
                        break;
                    case "maxDiscountWholesale":
                        setMaxDiscountWholesale(setting.value);
                        break;
                    case "companyName":
                        setCompanyName(setting.value);
                        break;
                    case "companyAddress":
                        setCompanyAddress(setting.value);
                        break;
                    default:
                        break;
                }
            })
        }
    }, [settings])

    useEffect(() => {
        if (settings.length == 0) {
            getBasicSetting();
        }
    }, [])


    return (
        <>
            <ConfirmDialog />
            <Toast ref={toast} />
            {
                loading ? <Loading /> : <>
                    <div className="page-header">
                        <h3 className="page-title">
                            ERP Settings
                        </h3>
                        <nav aria-label="breadcrumb">
                            <ol className="breadcrumb">
                                <li className="breadcrumb-item"><a href="#">Dashboard</a></li>
                                <li className="breadcrumb-item active" aria-current="page">ERP Settings</li>
                            </ol>
                        </nav>
                    </div>
                    <div className="row">
                        <div className="col-md-6 grid-margin stretch-card">
                            <div className="card">
                                <div className="card-body">
                                    <form onSubmit={(e: any) => saveBasicSaettings(e, 'companyName', companyName)} method="POST">
                                        <h4 className="card-title">Company Name</h4>
                                        <div className="forms-sample">
                                            <div className="form-group">
                                                <label htmlFor="exampleInputUsername1">Enter name</label>
                                                <input
                                                    type="text"
                                                    className="form-control"
                                                    placeholder="Eg. Devant IT Solutions Pvt. Ltd."
                                                    value={companyName}
                                                    onChange={(e) => setCompanyName(e.target.value)}
                                                />
                                            </div>
                                            <button className="btn btn-light">Save</button>
                                        </div>
                                    </form>
                                </div>
                            </div>
                        </div>
                        <div className="col-md-6 grid-margin stretch-card">
                            <div className="card">
                                <div className="card-body">
                                    <form onSubmit={(e: any) => saveBasicSaettings(e, 'companyAddress', companyAddress)}>
                                        <h4 className="card-title">Company Address</h4>
                                        <div className="forms-sample">
                                            <div className="form-group">
                                                <label htmlFor="exampleInputUsername1">Enter address</label>
                                                <input
                                                    type="text"
                                                    className="form-control"
                                                    placeholder="Eg. 7/9 Poddar Nagar 1st floor, Near South City, Kolkata 700068"
                                                    value={companyAddress}
                                                    onChange={(e) => setCompanyAddress(e.target.value)}
                                                />
                                            </div>
                                            <button className="btn btn-light">Save</button>
                                        </div>
                                    </form>
                                </div>
                            </div>
                        </div>


                        <div className="col-md-6 grid-margin stretch-card">
                            <div className="card">
                                <div className="card-body">
                                    <form onSubmit={(e: any) => saveBasicSaettings(e, 'maxDiscountRetail', maxDiscountRetail)} method="POST">
                                        <h4 className="card-title">Maximam discount for Retail</h4>
                                        <div className="forms-sample">
                                            <div className="form-group">
                                                <label htmlFor="exampleInputUsername1">Enter value (%)</label>
                                                <input
                                                    type="number"
                                                    className="form-control"
                                                    placeholder="Eg. 20"
                                                    value={maxDiscountRetail}
                                                    onChange={(e) => setMaxDiscountRetail(e.target.value)}
                                                />
                                            </div>
                                            <button className="btn btn-light">Save</button>
                                        </div>
                                    </form>
                                </div>
                            </div>
                        </div>
                        <div className="col-md-6 grid-margin stretch-card">
                            <div className="card">
                                <div className="card-body">
                                    <form onSubmit={(e: any) => saveBasicSaettings(e, 'maxDiscountWholesale', maxDiscountWholesale)}>
                                        <h4 className="card-title">Maximam discount for Wholesale</h4>
                                        <div className="forms-sample">
                                            <div className="form-group">
                                                <label htmlFor="exampleInputUsername1">Enter value (%)</label>
                                                <input
                                                    type="number"
                                                    className="form-control"
                                                    placeholder="Eg. 50"
                                                    value={maxDiscountWholesale}
                                                    onChange={(e) => setMaxDiscountWholesale(e.target.value)}
                                                />
                                            </div>
                                            <button className="btn btn-light">Save</button>
                                        </div>
                                    </form>
                                </div>
                            </div>
                        </div>
                    </div>
                </>
            }
        </>
    )
}

export default Settings