import React from 'react'
const RequisitionForm = () => {
  return (
    <div>
      <div className='card'>
        <div className='card-body'>
          <img src="./assets/images/sib-logo-2023-min.webp" alt="image" className='sandlogo'></img>
          <h1 className='requisheader'>Requisition Form</h1>
          <div className='tablerexquisitform'>

            <div className='nn'>
              <div className='n'>
                <table >

                  <tr>
                    <td className='fnwei'>Bill No</td>
                    <td colSpan={3} className='fnwei2'> Consignment Copy</td>

                  </tr>
                  <tr>
                    <td className='fnwei' rowSpan={2} >
                      Origin Form
                    </td>
                    <td className='fnwei' >
                      Product Ref No
                    </td>
                    <td colSpan={2}>
                      5890--
                    </td>
                  </tr>
                  <tr>
                    <td className='fnwei'>
                      Product Description
                    </td>
                    <td colSpan={2}>
                      5890--
                    </td>
                  </tr>
                  <tr>
                    <td className='fnwei' >
                      TO BE SHIPPED TO
                    </td>
                    <td colSpan={3}>
                      <p className='newbold'>Value: <span></span></p>
                      <p className='newbold'>Weight: <span></span> </p>
                      <p className='newbold'>Insurance Details:<span></span></p>
                    </td>
                  </tr>
                  <tr>
                    <td colSpan={3} > <p className='fnwei1'>Shipping Acknowledgment</p>
                      <p className='newbold'>Delivery By:</p>
                      <p className='newbold'>Date:</p>
                      <p className='newbold'>Name:</p>
                      <p className='newbold signt'>Signature:</p>
                      {/* <p className='newbold'>Stamp</p> */}
                    </td>
                    <td >
                      <p className='newbold stamp' >Stamp</p>
                    </td>
                  </tr>
                  <tr>
                    <td colSpan={2}> <p className='fnwei1'>Received By</p>
                      <p className='newbold'>Date</p>
                      <p className='newbold'>Name</p>
                      <p className='newbold signt'>Signature</p>

                    </td>
                    <td colSpan={2}><p className='fnwei1'>Delivery By </p>
                      <p className='newbold'>Date</p>
                      <p className='newbold'>Name</p>
                      <p className='newbold signt'>Signature</p>

                    </td>
                  </tr>
                  <tr>
                    <td colSpan={2}> <p className='newbold stamp1' >Stamp</p></td>
                    <td colSpan={2}><p className='newbold stamp1' >Stamp</p></td>
                  </tr>
                </table>
              </div>
              <div className='n1'>
                <table >
                  <tr>
                    <td className='fnwei'>Date</td>
                    <td>22-May-2025</td>
                  </tr>
                  <tr>
                    <td className='fnwei'>Unique No</td>
                    <td>CN-548726</td>
                  </tr>
                  <tr>
                    <td className='fnwei'>Checked By</td>
                    <td>Rajeev Kumar</td>
                  </tr>
                  <tr>
                    <td className='fnwei'>Date & Time</td>
                    <td>22-May-2025, 10:45 AM</td>
                  </tr>
                  <tr>
                    <td className='fnwei'>Origin City</td>
                    <td>Kolkata</td>
                  </tr>
                  <tr>
                    <td className='fnwei'>Origin Hub</td>
                    <td>Park Street Hub</td>
                  </tr>
                  <tr>
                    <td className='fnwei'>Destination City</td>
                    <td>Bengaluru</td>
                  </tr>
                  <tr>
                    <td className='fnwei'>Delivery Route No</td>
                    <td>R-BLR-009</td>
                  </tr>
                  <tr>
                    <td className='fnwei'>SNIB Service</td>
                    <td>Express Air Freight</td>
                  </tr>
                  <tr>
                    <td className='fnwei'>E-way Bill</td>
                    <td>EWB983452179</td>
                  </tr>
                  <tr>
                    <td className='fnwei'>Total Value</td>
                    <td>₹2,45,000</td>
                  </tr>
                  <tr>
                    <td className='fnwei'>Insured by</td>
                    <td>ICICI Lombard</td>
                  </tr>
                  <tr>
                    <td className='fnwei'>Total Value</td>
                    <td>₹2,45,000</td>
                  </tr>
                  <tr>
                    <td className='fnwei'>Liability Type</td>
                    <td>Full Coverage</td>
                  </tr>
                  <tr>
                    <td className='fnwei'>Net Weight(gm)</td>
                    <td>12,500</td>
                  </tr>
                  <tr>
                    <td className='fnwei'>Cust Gross Weight(gm)</td>
                    <td>13,200</td>
                  </tr>
                  <tr>
                    <td className='fnwei'>No.of Packages</td>
                    <td>6</td>
                  </tr>
                  <tr>
                    <td className='fnwei'>Others Type</td>
                    <td>Fragile – Handle With Care</td>
                  </tr>
                  <tr>
                    <td className='fnwei'>Additional Information</td>
                    <td>Requires cold storage during transit</td>
                  </tr>
                </table>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  )
}
export default RequisitionForm