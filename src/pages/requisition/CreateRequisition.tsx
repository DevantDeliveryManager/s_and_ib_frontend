import { useState } from "react"

const CreateRequisition = () => {
    const [formData, setFormData] = useState({
        billNo: '', requisitionDate: '', productRefNo: '', originFrom: '', originCity: '', originHub: '', shippedTo: '', destinationCity: '', destinationRoute: '', delhiveryDate: '', delhiveryBy: '', insuranceDetail: '', sibSecurity: '', eWayBill: '', totalValue: '', insuredBy: '', liabilityType: '', netWeight: '', custGrossWeight: '', noOfPackages: '', othersInfo: '', additionalInfo: ''
    });

    const [formError, setFormError] = useState({ billNo: false, requisitionDate: false, productRefNo: false, originFrom: false, originCity: false, originHub: false, shippedTo: false, destinationCity: false, destinationRoute: false, delhiveryDate: false, delhiveryBy: false, insuranceDetail: false, sibSecurity: false, eWayBill: false, totalValue: false, insuredBy: false, liabilityType: false, netWeight: false, custGrossWeight: false, noOfPackages: false, othersInfo: false, additionalInfo: false });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData((prevData) => ({
            ...prevData,
            [name]: value
        }));

        setFormError((prevError) => ({
            ...prevError,
            [name]: value == ''
        }));
    }



    return (
        <div>
            <div className="row">
                <div className="col-lg-12">
                    <div className="card">
                        <div className="card-body">
                            <h4 className="card-title newtitle">Consignment Copy</h4>
                            <form
                                className="cmxform"
                                id="signupForm"
                                method="get"
                                action="#"
                            >
                                <fieldset>
                                    <div className='row'>
                                        <div className='col-lg-6'>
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
                                        </div>
                                        <div className='col-lg-6'>
                                            <div className="form-group">
                                                <label htmlFor="Date">Date</label>
                                                <input
                                                    id="Date"
                                                    className="form-control"
                                                    name="requisitionDate"
                                                    type="date"
                                                    value={formData.requisitionDate}
                                                    onChange={(e) => handleChange(e)}
                                                />
                                            </div>
                                        </div>
                                        <div className='col-lg-6'>
                                            <div className="form-group">
                                                <label htmlFor="Origin Form">Origin Form</label>
                                                <select id="Origin Form" className="form-control form-control-lg"
                                                    name="originFrom"
                                                    value={formData.originFrom}
                                                    onChange={(e: any) => handleChange(e)}
                                                >
                                                    <option value="Origin Form">Origin Form</option>
                                                    <option value="Origin">Origin</option>
                                                </select>
                                            </div>
                                        </div>
                                        <div className='col-lg-6'>
                                            <div className="form-group">
                                                <label htmlFor="To be shipped to">To be shipped to</label>
                                                <select id="To be shipped to" className="form-control form-control-lg"
                                                    name="shippedTo"
                                                    value={formData.shippedTo}
                                                    onChange={(e: any) => handleChange(e)}
                                                >
                                                    <option value="shippedTo Form">shippedTo to</option>
                                                    <option value="shippedTo">shippedTo</option>
                                                </select>
                                            </div>
                                        </div>
                                        <div className='col-lg-3'>
                                            <div className="form-group">
                                                <label htmlFor="Product Ref No">Product Ref No</label>
                                                <input
                                                    id="Product Ref No"
                                                    className="form-control"
                                                    type="text"
                                                    name="productRefNo"
                                                    value={formData.productRefNo}
                                                    onChange={(e) => handleChange(e)}
                                                />
                                            </div>
                                        </div>
                                        <div className='col-lg-3'>
                                            <div className="form-group">
                                                <label htmlFor="Value">Value</label>
                                                <input
                                                    id="Value"
                                                    className="form-control"
                                                    type="text"
                                                    name="totalValue"
                                                    value={formData.totalValue}
                                                    onChange={(e) => handleChange(e)}
                                                />
                                            </div>
                                        </div>
                                        <div className='col-lg-3'>
                                            <div className="form-group">
                                                <label htmlFor="Weight">Weight</label>
                                                <input
                                                    id="Weight"
                                                    className="form-control"
                                                    type="text"
                                                    name="netWeight"
                                                    value={formData.netWeight}
                                                    onChange={(e) => handleChange(e)}
                                                />
                                            </div>
                                        </div>
                                        <div className='col-lg-3'>
                                            <div className="form-group">
                                                <label htmlFor="Insurance Details">Insurance Details</label>
                                                <input
                                                    id="Insurance Details"
                                                    className="form-control"
                                                    type="text"
                                                    name="insuranceDetail"
                                                    value={formData.insuranceDetail}
                                                    onChange={(e) => handleChange(e)}
                                                />
                                            </div>
                                        </div>
                                        <div className='col-lg-12'>
                                            <div className="form-group">
                                                <label htmlFor="exampleTextarea1">Product Description</label>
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
                                                <label htmlFor="Delivery By">Delivery By</label>
                                                <input
                                                    id="Delivery By"
                                                    className="form-control"
                                                    type="text"
                                                    name="delhiveryBy"
                                                    value={formData.delhiveryBy}
                                                    onChange={(e) => handleChange(e)}
                                                />
                                            </div>
                                        </div>
                                        <div className='col-lg-4'>
                                            <div className="form-group">
                                                <label htmlFor="Date">Delivery Date</label>
                                                <input
                                                    id="Date"
                                                    className="form-control"
                                                    type="date"
                                                    name="delhiveryDate"
                                                    value={formData.delhiveryDate}
                                                    onChange={(e) => handleChange(e)}
                                                />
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

                                        <div className="col-lg-6">
                                            <div className="form-group">
                                                <label htmlFor="checkedBy">Checked By</label>
                                                <input id="checkedBy" className="form-control" name="checkedBy" type="text" defaultValue="Rajeev Kumar" />
                                            </div>
                                        </div>

                                        <div className="col-lg-6">
                                            <div className="form-group">
                                                <label htmlFor="dateTime">Date & Time</label>
                                                <input id="dateTime" className="form-control" name="dateTime" type="text" defaultValue="22-May-2025, 10:45 AM" />
                                            </div>
                                        </div>

                                        <div className="col-lg-6">
                                            <div className="form-group">
                                                <label htmlFor="originCity">Origin City</label>
                                                <input id="originCity" className="form-control"
                                                    name="originCity" type="text"
                                                    value={formData.originCity}
                                                    onChange={(e) => handleChange(e)}
                                                />
                                            </div>
                                        </div>

                                        <div className="col-lg-6">
                                            <div className="form-group">
                                                <label htmlFor="originHub">Origin Hub</label>
                                                <input id="originHub" className="form-control"
                                                    name="originHub" type="text"
                                                    value={formData.originHub}
                                                    onChange={(e) => handleChange(e)}
                                                />
                                            </div>
                                        </div>

                                        <div className="col-lg-6">
                                            <div className="form-group">
                                                <label htmlFor="destinationCity">Destination City</label>
                                                <input id="destinationCity" className="form-control" name="destinationCity" type="text" defaultValue="Bengaluru" />
                                            </div>
                                        </div>

                                        <div className="col-lg-6">
                                            <div className="form-group">
                                                <label htmlFor="routeNo">Delivery Route No</label>
                                                <input id="routeNo" className="form-control" name="routeNo" type="text" defaultValue="R-BLR-009" />
                                            </div>
                                        </div>

                                        <div className="col-lg-6">
                                            <div className="form-group">
                                                <label htmlFor="snibService">SNIB Service</label>
                                                <input id="snibService" className="form-control" name="snibService" type="text" defaultValue="Express Air Freight" />
                                            </div>
                                        </div>

                                        <div className="col-lg-6">
                                            <div className="form-group">
                                                <label htmlFor="ewayBill">E-way Bill</label>
                                                <input id="ewayBill" className="form-control" name="ewayBill" type="text" defaultValue="EWB983452179" />
                                            </div>
                                        </div>

                                        <div className="col-lg-6">
                                            <div className="form-group">
                                                <label htmlFor="totalValue">Total Value</label>
                                                <input id="totalValue" className="form-control" name="totalValue" type="text" defaultValue="₹2,45,000" />
                                            </div>
                                        </div>

                                        <div className="col-lg-6">
                                            <div className="form-group">
                                                <label htmlFor="insuredBy">Insured by</label>
                                                <input id="insuredBy" className="form-control"
                                                    name="insuredBy" type="text"
                                                    value={formData.insuredBy}
                                                    onChange={(e) => handleChange(e)}
                                                />
                                            </div>
                                        </div>

                                        <div className="col-lg-6">
                                            <div className="form-group">
                                                <label htmlFor="liabilityType">Liability Type</label>
                                                <input id="liabilityType" className="form-control" name="liabilityType" type="text"
                                                    value={formData.liabilityType}
                                                    onChange={(e) => handleChange(e)}
                                                />
                                            </div>
                                        </div>

                                        <div className="col-lg-6">
                                            <div className="form-group">
                                                <label htmlFor="netWeight">Net Weight (gm)</label>
                                                <input id="netWeight" className="form-control"
                                                    name="netWeight" type="text"
                                                    value={formData.netWeight}
                                                    onChange={(e) => handleChange(e)}
                                                />
                                            </div>
                                        </div>

                                        <div className="col-lg-6">
                                            <div className="form-group">
                                                <label htmlFor="grossWeight">Cust Gross Weight (gm)</label>
                                                <input id="grossWeight" className="form-control"
                                                    type="text"
                                                    name="custGrossWeight"
                                                    value={formData.custGrossWeight}
                                                    onChange={(e) => handleChange(e)}
                                                />
                                            </div>
                                        </div>

                                        <div className="col-lg-6">
                                            <div className="form-group">
                                                <label htmlFor="packages">No. of Packages</label>
                                                <input id="packages" className="form-control" type="text"
                                                    name="noOfPackages"
                                                    value={formData.noOfPackages}
                                                    onChange={(e) => handleChange(e)}
                                                />
                                            </div>
                                        </div>

                                        <div className="col-lg-6">
                                            <div className="form-group">
                                                <label htmlFor="othersType">Others Info</label>
                                                <input id="othersType" className="form-control"
                                                    type="text"
                                                    name="othersInfo"
                                                    value={formData.othersInfo}
                                                    onChange={(e) => handleChange(e)}
                                                />
                                            </div>
                                        </div>

                                        <div className="col-lg-12">
                                            <div className="form-group">
                                                <label htmlFor="additionalInfo">Additional Information</label>
                                                <input id="additionalInfo" className="form-control" type="text"
                                                    name="additionalInfo"
                                                    value={formData.additionalInfo}
                                                    onChange={(e) => handleChange(e)}
                                                />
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
    )
}

export default CreateRequisition