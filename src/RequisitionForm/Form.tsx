import React from 'react'
const Form = () => {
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
                                 className="form-control"
                                 name="Bill No"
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
                        <div className='col-lg-6'>
                           <div className="form-group">
                              <label htmlFor="Origin Form">Origin Form</label>
                              <input
                                 id="Origin Form"
                                 className="form-control"
                                 name="Origin Form"
                                 type="text"
                                 />
                           </div>
                        </div>
                        <div className='col-lg-6'>
                           <div className="form-group">
                              <label htmlFor="To be shipped to">To be shipped to</label>
                              <input
                                 id="To be shipped to"
                                 className="form-control"
                                 name="To be shipped to"
                                 type="text"
                                 />
                           </div>
                        </div>
                        <div className='col-lg-3'>
                           <div className="form-group">
                              <label htmlFor="Product Ref No">Product Ref No</label>
                              <input
                                 id="Product Ref No"
                                 className="form-control"
                                 name="Product Ref No"
                                 type="text"
                                 />
                           </div>
                        </div>
                        <div className='col-lg-3'>
                           <div className="form-group">
                              <label htmlFor="Value">Value</label>
                              <input
                                 id="Value"
                                 className="form-control"
                                 name="Value"
                                 type="text"
                                 />
                           </div>
                        </div>
                        <div className='col-lg-3'>
                           <div className="form-group">
                              <label htmlFor="Weight">Weight</label>
                              <input
                                 id="Weight"
                                 className="form-control"
                                 name="Weight"
                                 type="text"
                                 />
                           </div>
                        </div>
                        <div className='col-lg-3'>
                           <div className="form-group">
                              <label htmlFor="Insurance Details">Insurance Details</label>
                              <input
                                 id="Insurance Details"
                                 className="form-control"
                                 name="Insurance Details"
                                 type="text"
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
                                 defaultValue={""}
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
                                 name="Delivery By"
                                 type="text"
                                 />
                           </div>
                        </div>
                        <div className='col-lg-4'>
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
      <label htmlFor="uniqueNo">Unique No</label>
      <input id="uniqueNo" className="form-control" name="uniqueNo" type="text" defaultValue="CN-548726" />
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
      <input id="originCity" className="form-control" name="originCity" type="text" defaultValue="Kolkata" />
    </div>
  </div>

  <div className="col-lg-6">
    <div className="form-group">
      <label htmlFor="originHub">Origin Hub</label>
      <input id="originHub" className="form-control" name="originHub" type="text" defaultValue="Park Street Hub" />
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
      <input id="insuredBy" className="form-control" name="insuredBy" type="text" defaultValue="ICICI Lombard" />
    </div>
  </div>

  <div className="col-lg-6">
    <div className="form-group">
      <label htmlFor="liabilityType">Liability Type</label>
      <input id="liabilityType" className="form-control" name="liabilityType" type="text" defaultValue="Full Coverage" />
    </div>
  </div>

  <div className="col-lg-6">
    <div className="form-group">
      <label htmlFor="netWeight">Net Weight (gm)</label>
      <input id="netWeight" className="form-control" name="netWeight" type="text" defaultValue="12,500" />
    </div>
  </div>

  <div className="col-lg-6">
    <div className="form-group">
      <label htmlFor="grossWeight">Cust Gross Weight (gm)</label>
      <input id="grossWeight" className="form-control" name="grossWeight" type="text" defaultValue="13,200" />
    </div>
  </div>

  <div className="col-lg-6">
    <div className="form-group">
      <label htmlFor="packages">No. of Packages</label>
      <input id="packages" className="form-control" name="packages" type="text" defaultValue="6" />
    </div>
  </div>

  <div className="col-lg-6">
    <div className="form-group">
      <label htmlFor="othersType">Others Type</label>
      <input id="othersType" className="form-control" name="othersType" type="text" defaultValue="Fragile – Handle With Care" />
    </div>
  </div>

  <div className="col-lg-12">
    <div className="form-group">
      <label htmlFor="additionalInfo">Additional Information</label>
      <input id="additionalInfo" className="form-control" name="additionalInfo" type="text" defaultValue="Requires cold storage during transit" />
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
export default Form