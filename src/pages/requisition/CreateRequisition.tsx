import { ConfirmDialog, confirmDialog } from "primereact/confirmdialog";
import { useState } from "react"
import { saveRequisitionApi } from "../../apis/requisition";
import { useToast } from "../../hooks/useToast";
import { Toast } from "primereact/toast";
import Loading from "../../components/Loading";
import { Dialog } from "primereact/dialog";


const CreateRequisition = () => {
    // ========== STATES ==========
    const [loading, setLoading] = useState(false);
    const [visible, setVisible] = useState(false);

    const [formData, setFormData] = useState({
        billNo: 'f', requisitionDate: '', productRefNo: '', originFrom: '', originCity: '', originHub: '', shippedTo: '', destinationCity: '', delhiveryRouteNo: '', delhiveryDate: '', delhiveryBy: '', insuranceDetail: '', snibService: '', eWayBill: '', totalValue: '', insuredBy: '', liabilityType: '', netWeight: '', custGrossWeight: '', noOfPackages: '', othersInfo: '', additionalInfo: ''
    });
    const [formError, setFormError] = useState({ billNo: false, requisitionDate: false, productRefNo: false, originFrom: false, originCity: false, originHub: false, shippedTo: false, destinationCity: false, delhiveryRouteNo: false, delhiveryDate: false, delhiveryBy: false, insuranceDetail: false, snibService: false, eWayBill: false, totalValue: false, insuredBy: false, liabilityType: false, netWeight: false, custGrossWeight: false, noOfPackages: false, othersInfo: false, additionalInfo: false });



    // =========== HOOKS ===========
    const { toast, show } = useToast();


    // ============ FORM DATA HANDLER ===========
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData((prevData) => ({
            ...prevData,
            [name]: value
        }));

        setFormError((prevError) => ({
            ...prevError,
            [name]: !validateField(name, value)
        }));
    }

    // =========== FORM VALIDATION ============
    const validateField = (name: string, value: string): boolean => {
        switch (name) {
            default:
                return value.trim().length > 0;
        }
    };

    // ============= FORM SUBMISSION ============
    const saveRequisition = (e: React.FormEvent) => {
        e.preventDefault();


        // setVisible(true);
        // return;


        // form validation
        const errors: any = {};
        let isValid = true;
        for (const [key, value] of Object.entries(formData)) {
            const fieldIsValid = validateField(key, value);
            errors[key] = !fieldIsValid;
            if (!fieldIsValid) isValid = false;
        }
        setFormError(errors);
        console.log(isValid, errors);

        if (!isValid) return;
        console.log(formData);

        // if form is valid, show confirmation dialog to save
        confirmDialog({
            message: 'Are you sure you want to save?',
            header: 'Save Confirmation',
            icon: 'pi pi-info-circle',
            defaultFocus: 'reject',
            acceptClassName: 'p-button-success',
            draggable: false,
            accept: async () => {
                setLoading(true);
                const consignmentForm = new FormData();

                try {
                    const request: any = await saveRequisitionApi(consignmentForm);
                    const response = await request.json();
                    if (request.status === 200) {
                        show("success", "Done", response.message);
                        setFormData(
                            {
                                billNo: '', requisitionDate: '', productRefNo: '', originFrom: '', originCity: '', originHub: '', shippedTo: '', destinationCity: '', delhiveryRouteNo: '', delhiveryDate: '', delhiveryBy: '', insuranceDetail: '', snibService: '', eWayBill: '', totalValue: '', insuredBy: '', liabilityType: '', netWeight: '', custGrossWeight: '', noOfPackages: '', othersInfo: '', additionalInfo: ''
                            }
                        );
                    } else {
                        show("info", "Sorry!", response.message);
                    }
                } catch (error: any) {
                    show("error", "Sorry!", error.message);
                } finally {
                    setLoading(false);
                }
            }
        })
    }


    return (
        <>
            <ConfirmDialog />
            <Toast ref={toast} />
            {
                loading ? <Loading /> : <>
                    <div>
                        <div className="row">
                            <div className="col-lg-12">
                                <div className="card">
                                    <div className="card-body">
                                        <h4 className="card-title newtitle">Consignment Copy</h4>
                                        <hr />
                                        <form
                                            className="cmxform"
                                            id="signupForm"
                                            method="get"
                                            action="#"
                                            onSubmit={(e) => saveRequisition(e)}
                                        >
                                            <fieldset>
                                                <div className='row'>

                                                    <div className='col-lg-12'>
                                                        <h3 className='nameheadnew'><i className="fa-solid fa-cube newflat"></i>Primary details</h3>
                                                    </div>

                                                    {/* <div className='col-lg-6'>
                                            <div className="form-group">
                                                <label htmlFor="Bill No">Bill No</label>
                                                <input
                                                    id="Bill No"
                                                    className={`form-control ${formError.billNo ? 'is-invalid' : ''}`}
                                                    name="billNo"
                                                    type="text"
                                                    value={formData.billNo}
                                                    onChange={(e) => handleChange(e)}
                                                />

                                                {
                                                    formError.billNo && <p className="text-danger float-right mr-1">Bill No is required</p>
                                                }
                                            </div>
                                        </div> */}

                                                    <div className='col-lg-2'>
                                                        <div className="form-group">
                                                            <label htmlFor="Date">Consignment Date <span className="text-danger">*</span></label>
                                                            <input
                                                                id="Date"
                                                                className={`form-control ${formError.requisitionDate ? 'is-invalid' : ''}`}
                                                                name="requisitionDate"
                                                                type="date"
                                                                value={formData.requisitionDate}
                                                                onChange={(e) => handleChange(e)}
                                                            />
                                                            {
                                                                formError.requisitionDate && <p className="text-danger float-right mr-1">please enter valid date</p>
                                                            }
                                                        </div>
                                                    </div>

                                                    <div className='col-lg-5'>
                                                        <div className="form-group">
                                                            <label htmlFor="Origin Form">Origin Form<span className="text-danger">*</span></label>
                                                            <select id="Origin Form" className={`form-control form-control-lg ${formError.originFrom ? 'is-invalid' : ''}`}
                                                                name="originFrom"
                                                                value={formData.originFrom}
                                                                onChange={(e: any) => handleChange(e)}
                                                            >
                                                                <option value="Origin Form">Origin Form</option>
                                                                <option value="Origin">Origin</option>
                                                            </select>
                                                            {
                                                                formError.originFrom && <p className="text-danger float-right mr-1">Origin from location is required</p>
                                                            }
                                                        </div>
                                                    </div>

                                                    <div className='col-lg-5'>
                                                        <div className="form-group">
                                                            <label htmlFor="To be shipped to">To be shipped to<span className="text-danger">*</span></label>
                                                            <select id="To be shipped to" className={`form-control form-control-lg ${formError.shippedTo ? 'is-invalid' : ''}`}
                                                                name="shippedTo"
                                                                value={formData.shippedTo}
                                                                onChange={(e: any) => handleChange(e)}
                                                            >
                                                                <option value="shippedTo Form">shippedTo to</option>
                                                                <option value="shippedTo">shippedTo</option>
                                                            </select>
                                                            {
                                                                formError.shippedTo && <p className="text-danger float-right mr-1">Shipped to location in required</p>
                                                            }
                                                        </div>
                                                    </div>

                                                    <div className='col-lg-3'>
                                                        <div className="form-group">
                                                            <label htmlFor="Product Ref No">Product Ref No<span className="text-danger">*</span></label>
                                                            <input
                                                                id="Product Ref No"
                                                                className={`form-control ${formError.productRefNo ? 'is-invalid' : ''}`}
                                                                type="text"
                                                                name="productRefNo"
                                                                value={formData.productRefNo}
                                                                onChange={(e) => handleChange(e)}
                                                            />
                                                            {
                                                                formError.productRefNo && <p className="text-danger float-right mr-1">Product ref no. is required</p>
                                                            }
                                                        </div>
                                                    </div>

                                                    <div className='col-lg-3'>
                                                        <div className="form-group">
                                                            <label htmlFor="Value">Value<span className="text-danger">*</span></label>
                                                            <input
                                                                id="Value"
                                                                className={`form-control ${formError.totalValue ? 'is-invalid' : ''}`}
                                                                type="text"
                                                                name="totalValue"
                                                                value={formData.totalValue}
                                                                onChange={(e) => handleChange(e)}
                                                            />
                                                            {
                                                                formError.totalValue && <p className="text-danger float-right mr-1">Shipped to location in required</p>
                                                            }
                                                        </div>
                                                    </div>

                                                    <div className='col-lg-3'>
                                                        <div className="form-group">
                                                            <label htmlFor="Weight">New Weight<span className="text-danger">*</span></label>
                                                            <input
                                                                id="Weight"
                                                                className={`form-control ${formError.netWeight ? 'is-invalid' : ''}`}
                                                                type="text"
                                                                name="netWeight"
                                                                value={formData.netWeight}
                                                                onChange={(e) => handleChange(e)}
                                                            />
                                                            {
                                                                formError.netWeight && <p className="text-danger float-right mr-1">Shipped to location in required</p>
                                                            }
                                                        </div>
                                                    </div>

                                                    <div className='col-lg-3'>
                                                        <div className="form-group">
                                                            <label htmlFor="Insurance Details">Insurance Details<span className="text-danger">*</span></label>
                                                            <input
                                                                id="Insurance Details"
                                                                className={`form-control ${formError.insuranceDetail ? 'is-invalid' : ''}`}
                                                                type="text"
                                                                name="insuranceDetail"
                                                                value={formData.insuranceDetail}
                                                                onChange={(e) => handleChange(e)}
                                                            />
                                                            {
                                                                formError.insuranceDetail && <p className="text-danger float-right mr-1">Shipped to location in required</p>
                                                            }
                                                        </div>
                                                    </div>

                                                    <div className='col-lg-12'>
                                                        <div className="form-group">
                                                            <label htmlFor="exampleTextarea1">Product Description<span className="text-danger">*</span></label>
                                                            <textarea
                                                                className="form-control"
                                                                id="exampleTextarea1"
                                                                rows={4}
                                                            // defaultValue={formData}
                                                            />
                                                        </div>
                                                    </div>

                                                    <div className='col-lg-12'>
                                                        <h3 className='nameheadnew'><i className="fa-solid fa-cube newflat"></i>Shipping Acknowledgment</h3>
                                                    </div>

                                                    <div className='col-lg-4'>
                                                        <div className="form-group">
                                                            <label htmlFor="Delivery By">Delivery By<span className="text-danger">*</span></label>
                                                            <input
                                                                id="Delivery By"
                                                                className={`form-control ${formError.delhiveryBy ? 'is-invalid' : ''}`}
                                                                type="text"
                                                                name="delhiveryBy"
                                                                value={formData.delhiveryBy}
                                                                onChange={(e) => handleChange(e)}
                                                            />
                                                            {
                                                                formError.delhiveryBy && <p className="text-danger float-right mr-1">Delhivery by is required</p>
                                                            }
                                                        </div>
                                                    </div>

                                                    <div className='col-lg-4'>
                                                        <div className="form-group">
                                                            <label htmlFor="Date">Delivery Date<span className="text-danger">*</span></label>
                                                            <input
                                                                id="Date"
                                                                className={`form-control ${formError.delhiveryDate ? 'is-invalid' : ''}`}
                                                                type="date"
                                                                name="delhiveryDate"
                                                                value={formData.delhiveryDate}
                                                                onChange={(e) => handleChange(e)}
                                                            />
                                                            {
                                                                formError.delhiveryDate && <p className="text-danger float-right mr-1">Delhivery date is required</p>
                                                            }
                                                        </div>
                                                    </div>

                                                    <div className='col-lg-4'>
                                                        <div className="form-group">
                                                            <label htmlFor="Name">Name</label>
                                                            <input
                                                                id="Name"
                                                                className="form-control"
                                                                name="Name"
                                                                type="text"
                                                            />
                                                        </div>
                                                    </div>

                                                    <div className='col-lg-12'>
                                                        <h3 className='nameheadnew'><i className="fa-solid fa-cube newflat"></i>Received By</h3>
                                                    </div>

                                                    <div className='col-lg-6'>
                                                        <div className="form-group">
                                                            <label htmlFor="Name">Name</label>
                                                            <input
                                                                id="Name"
                                                                className="form-control"
                                                                name="Name"
                                                                type="text"
                                                            />
                                                        </div>
                                                    </div>

                                                    <div className='col-lg-6'>
                                                        <div className="form-group">
                                                            <label htmlFor="Date">Date</label>
                                                            <input
                                                                id="Date"
                                                                className="form-control"
                                                                name="Date"
                                                                type="date"
                                                            />
                                                        </div>
                                                    </div>

                                                    <div className='col-lg-12'>
                                                        <h3 className='nameheadnew'><i className="fa-solid fa-cube newflat"></i>Delivery By</h3>
                                                    </div>

                                                    <div className='col-lg-6'>
                                                        <div className="form-group">
                                                            <label htmlFor="Name">Name</label>
                                                            <input
                                                                id="Name"
                                                                className="form-control"
                                                                name="Name"
                                                                type="text"
                                                            />
                                                        </div>
                                                    </div>

                                                    <div className='col-lg-6'>
                                                        <div className="form-group">
                                                            <label htmlFor="Date">Date</label>
                                                            <input
                                                                id="Date"
                                                                className="form-control"
                                                                name="Date"
                                                                type="date"
                                                            />
                                                        </div>
                                                    </div>

                                                    <div className='col-lg-12'>
                                                        <h3 className='nameheadnew'><i className="fa-solid fa-cube newflat"></i>Additional Details</h3>
                                                    </div>

                                                    <div className="col-lg-6">
                                                        <div className="form-group">
                                                            <label htmlFor="originCity">Origin City<span className="text-danger">*</span></label>
                                                            <input id="originCity" className={`form-control ${formError.originCity ? 'is-invalid' : ''}`}
                                                                name="originCity" type="text"
                                                                value={formData.originCity}
                                                                onChange={(e) => handleChange(e)}
                                                            />
                                                            {
                                                                formError.originCity && <p className="text-danger float-right mr-1">Origin city is required</p>
                                                            }
                                                        </div>
                                                    </div>

                                                    <div className="col-lg-6">
                                                        <div className="form-group">
                                                            <label htmlFor="originHub">Origin Hub<span className="text-danger">*</span></label>
                                                            <input id="originHub" className={`form-control ${formError.originHub ? 'is-invalid' : ''}`}
                                                                name="originHub" type="text"
                                                                value={formData.originHub}
                                                                onChange={(e) => handleChange(e)}
                                                            />
                                                            {
                                                                formError.originHub && <p className="text-danger float-right mr-1">Origin hub is required</p>
                                                            }
                                                        </div>
                                                    </div>

                                                    <div className="col-lg-6">
                                                        <div className="form-group">
                                                            <label htmlFor="destinationCity">Destination City<span className="text-danger">*</span></label>
                                                            <input id="destinationCity" type="text"
                                                                className={`form-control ${formError.destinationCity ? 'is-invalid' : ''}`}
                                                                name="destinationCity"
                                                                value={formData.destinationCity}
                                                                onChange={(e) => handleChange(e)}
                                                            />
                                                            {
                                                                formError.destinationCity && <p className="text-danger float-right mr-1">Destination city is required</p>
                                                            }
                                                        </div>
                                                    </div>

                                                    <div className="col-lg-6">
                                                        <div className="form-group">
                                                            <label htmlFor="routeNo">Delivery Route No<span className="text-danger">*</span></label>
                                                            <select id="routeNo" className={`form-control form-control-lg ${formError.delhiveryRouteNo ? 'is-invalid' : ''}`}
                                                                name="delhiveryRouteNo"
                                                                value={formData.delhiveryRouteNo}
                                                                onChange={(e: any) => handleChange(e)}
                                                            >
                                                                <option value="shippedTo Form">shippedTo to</option>
                                                                <option value="shippedTo">shippedTo</option>
                                                            </select>
                                                            {
                                                                formError.delhiveryRouteNo && <p className="text-danger float-right mr-1">Delhivery route no. is required</p>
                                                            }
                                                        </div>
                                                    </div>

                                                    <div className="col-lg-6">
                                                        <div className="form-group">
                                                            <label htmlFor="snibService">SNIB Service<span className="text-danger">*</span></label>
                                                            <input id="snibService" type="text"
                                                                className={`form-control ${formError.snibService ? 'is-invalid' : ''}`}
                                                                name="snibService"
                                                                value={formData.snibService}
                                                                onChange={(e) => handleChange(e)}
                                                            />
                                                            {
                                                                formError.snibService && <p className="text-danger float-right mr-1">SNIB service is required</p>
                                                            }
                                                        </div>
                                                    </div>

                                                    <div className="col-lg-6">
                                                        <div className="form-group">
                                                            <label htmlFor="ewayBill">E-way Bill<span className="text-danger">*</span></label>
                                                            <input id="ewayBill" type="text"
                                                                className={`form-control ${formError.eWayBill ? 'is-invalid' : ''}`}
                                                                name="eWayBill"
                                                                value={formData.eWayBill}
                                                                onChange={(e) => handleChange(e)}
                                                            />
                                                            {
                                                                formError.eWayBill && <p className="text-danger float-right mr-1">E-Way bill is required</p>
                                                            }
                                                        </div>
                                                    </div>

                                                    <div className="col-lg-6">
                                                        <div className="form-group">
                                                            <label htmlFor="totalValue">Total Value<span className="text-danger">*</span></label>
                                                            <input id="totalValue" type="text"
                                                                className={`form-control ${formError.totalValue ? 'is-invalid' : ''}`}
                                                                name="totalValue"
                                                                value={formData.totalValue}
                                                                onChange={(e) => handleChange(e)}
                                                            />
                                                            {
                                                                formError.totalValue && <p className="text-danger float-right mr-1">Total value is required</p>
                                                            }
                                                        </div>
                                                    </div>

                                                    <div className="col-lg-6">
                                                        <div className="form-group">
                                                            <label htmlFor="insuredBy">Insured by<span className="text-danger">*</span></label>
                                                            <input id="insuredBy" type="text"
                                                                className={`form-control ${formError.insuredBy ? 'is-invalid' : ''}`}
                                                                name="insuredBy"
                                                                value={formData.insuredBy}
                                                                onChange={(e) => handleChange(e)}
                                                            />
                                                            {
                                                                formError.insuredBy && <p className="text-danger float-right mr-1">Insured by is required</p>
                                                            }
                                                        </div>
                                                    </div>

                                                    <div className="col-lg-6">
                                                        <div className="form-group">
                                                            <label htmlFor="liabilityType">Liability Type<span className="text-danger">*</span></label>
                                                            <input id="liabilityType" type="text"
                                                                className={`form-control ${formError.liabilityType ? 'is-invalid' : ''}`}
                                                                name="liabilityType"
                                                                value={formData.liabilityType}
                                                                onChange={(e) => handleChange(e)}
                                                            />
                                                            {
                                                                formError.liabilityType && <p className="text-danger float-right mr-1">Liability type required</p>
                                                            }
                                                        </div>
                                                    </div>

                                                    <div className="col-lg-6">
                                                        <div className="form-group">
                                                            <label htmlFor="netWeight">Net Weight (gm)<span className="text-danger">*</span></label>
                                                            <input id="netWeight" type="text"
                                                                className={`form-control ${formError.netWeight ? 'is-invalid' : ''}`}
                                                                name="netWeight"
                                                                value={formData.netWeight}
                                                                onChange={(e) => handleChange(e)}
                                                            />
                                                            {
                                                                formError.netWeight && <p className="text-danger float-right mr-1">Net weight is required</p>
                                                            }
                                                        </div>
                                                    </div>

                                                    <div className="col-lg-6">
                                                        <div className="form-group">
                                                            <label htmlFor="grossWeight">Cust Gross Weight (gm)<span className="text-danger">*</span></label>
                                                            <input id="grossWeight" type="text"
                                                                className={`form-control ${formError.custGrossWeight ? 'is-invalid' : ''}`}
                                                                name="custGrossWeight"
                                                                value={formData.custGrossWeight}
                                                                onChange={(e) => handleChange(e)}
                                                            />
                                                            {
                                                                formError.custGrossWeight && <p className="text-danger float-right mr-1">Cust gross weight is required</p>
                                                            }
                                                        </div>
                                                    </div>

                                                    <div className="col-lg-6">
                                                        <div className="form-group">
                                                            <label htmlFor="packages">No. of Packages<span className="text-danger">*</span></label>
                                                            <input id="packages" type="text"
                                                                className={`form-control ${formError.noOfPackages ? 'is-invalid' : ''}`}
                                                                name="noOfPackages"
                                                                value={formData.noOfPackages}
                                                                onChange={(e) => handleChange(e)}
                                                            />
                                                            {
                                                                formError.noOfPackages && <p className="text-danger float-right mr-1">Number of packages is required</p>
                                                            }
                                                        </div>
                                                    </div>

                                                    <div className="col-lg-12">
                                                        <div className="form-group">
                                                            <label htmlFor="othersType">Others Info<span className="text-danger">*</span></label>
                                                            <input id="othersType" type="text"
                                                                className={`form-control ${formError.othersInfo ? 'is-invalid' : ''}`}
                                                                name="othersInfo"
                                                                value={formData.othersInfo}
                                                                onChange={(e) => handleChange(e)}
                                                            />
                                                            {
                                                                formError.othersInfo && <p className="text-danger float-right mr-1">Others info is required</p>
                                                            }
                                                        </div>
                                                    </div>

                                                    <div className="col-lg-12">
                                                        <div className="form-group">
                                                            <label htmlFor="additionalInfo">Additional Information<span className="text-danger">*</span></label>
                                                            <input id="additionalInfo" type="text"
                                                                className={`form-control ${formError.additionalInfo ? 'is-invalid' : ''}`}
                                                                name="additionalInfo"
                                                                value={formData.additionalInfo}
                                                                onChange={(e) => handleChange(e)}
                                                            />
                                                            {
                                                                formError.additionalInfo && <p className="text-danger float-right mr-1">Additional info is required</p>
                                                            }
                                                        </div>
                                                    </div>
                                                </div>

                                                <input
                                                    className="btn btn-primary newbutton"
                                                    type="submit"
                                                    defaultValue="Submit"
                                                />
                                            </fieldset>
                                        </form>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </>
            }


            <Dialog header='Update Delivery person' visible={visible} onHide={() => { if (!visible) return; setVisible(false); }}
                style={{ width: '80vw' }} breakpoints={{ '960px': '75vw', '641px': '100vw' }} position='top' draggable={true}>
                <hr />
                <div className="flex flex-column gap-3" style={{ height: '50vh' }}>

                </div>

            </Dialog>
        </>
    )
}

export default CreateRequisition