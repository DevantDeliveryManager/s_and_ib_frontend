import { useEffect, useRef, useState } from "react";
import { useDispatch } from "react-redux";
import { useParams } from "react-router";
import {
  getRequisitionByIdApi,
  printRequisitionApi
} from "../../apis/requisition";
import {
  updateRequisition
} from "../../redux/slices/RequisitionSlice";
import { useToast } from "../../hooks/useToast";
import Loading from "../../components/Loading";
import { ConfirmDialog } from "primereact/confirmdialog";
import { Toast } from "primereact/toast";
import useDateFormat from "../../hooks/useDateFormat";
import { useReactToPrint } from "react-to-print";
import { FaPrint } from "react-icons/fa6";
import usePermissionCheck from "../../hooks/usePermissionCheck";


const ViewRequisition = () => {
  const [loading, setLoading] = useState(false);
  const [requisition, setRequisition] = useState<any>({});

  // const { requisitions, isFetchRequisition } = useSelector(
  //   (state: any) => state.RequisitionSlice
  // );

  const printComponentRef = useRef<HTMLDivElement | null>(null);
  const checkPermission = usePermissionCheck();
  const { requisitionId } = useParams();
  const dispatch = useDispatch();
  const { toast, show } = useToast();
  const { formatDatePlain } = useDateFormat();

  const printRequisitionHandle = async () => {
    try {
      setLoading(true);
      const request: any = await printRequisitionApi(requisitionId);
      const response = await request.json();

      if (request.status === 200) {
        dispatch(updateRequisition(response.getData));
      } else {
        show("info", "Sorry!", response.message);
      }
    } catch (error: any) {
      show("error", "Sorry!", error.message);
    } finally {
      setLoading(false);
    }
  };

  const getRequisitionByIdHandle = async () => {
    try {
      setLoading(true);
      const request: any = await getRequisitionByIdApi(requisitionId);
      const response = await request.json();

      if (request.status === 200) {
        setRequisition(response.getData[0]);
      } else {
        show("info", "Sorry!", response.message);
      }
    } catch (error: any) {
      show("error", "Sorry!", error.message);
    } finally {
      setLoading(false);
    }
  };

  // useEffect(() => {
  //   setRequisition(
  //     requisitions.find((requisition: any) => requisition._id === requisitionId)
  //   );
  // }, [requisitionId, requisitions]);

  useEffect(() => {
    getRequisitionByIdHandle();
  }, [requisitionId]);

  useEffect(() => {
    console.log(requisition);
  }, [requisition]);

  // useEffect(() => {
  //   if (isFetchRequisition === false) {
  //     getRequisitionHandle();
  //   }
  // }, []);

  const handlePrint = useReactToPrint({
    //@ts-ignore
    contentRef: printComponentRef,
    documentTitle: `Requisition-${requisition?.billNo}`,
    onAfterPrint: () => {
      printRequisitionHandle();
      show("success", "Success", "Requisition printed successfully!");
    },
  });

  return (
    <>
      <ConfirmDialog />
      <Toast ref={toast} />
      {loading ? (
        <Loading />
      ) : (
        <div>
          {checkPermission("print_consignment") &&
            requisition.approveStatus === "Approved" ? (
            checkPermission("no_limit_print_consignment") ||
              requisition.printCount < 2 ? (
              <div className="d-flex justify-content-end">
                <button
                  className="btn btn-success mb-4"
                  onClick={() => handlePrint()}
                >
                  <FaPrint /> Print
                </button>
              </div>
            ) : (
              <h5 className="text-danger text-center">
                You have reached the maximum print limit.
              </h5>
            )
          ) : null}

          <div ref={printComponentRef} className="card">
            <div className="card-body">
              <div className="logoimg">
                <img
                  src="./assets/images/sib-logo-2023-min.webp"
                  alt="image"
                  className="sandlogo"
                ></img>
                <img
                  src="./assets/images/pcchandrajewel.png"
                  alt="image"
                  className="sandlogo"
                ></img>
              </div>
              {/* <h1 className="requisheader">Consignment Copy</h1> */}
              <div className="tablerexquisitform">
                <div className="nn">
                  <div className="n">
                    <table>
                      <tr>
                        <td>
                          <b>BILL NO.: </b>
                          <br></br>
                          <span>{requisition?.billNo}</span>
                        </td>
                        <td>
                          <b>PICKUP AT: </b>
                          <br></br>
                          <span>{formatDatePlain(requisition?.requisitionDate)} ({requisition?.pickupTime})</span>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          <b>ORIGIN CITY: </b>
                          <br></br>
                          <span>{requisition?.originFrom?.city}</span>
                        </td>
                        <td>
                          <b>DESTINATION CITY: </b>
                          <br></br>
                          <span>{requisition?.shippedTo?.city}</span>
                        </td>
                      </tr>

                      <tr>
                        <td>
                          <b>DESTINATION HUB:</b>
                          <br></br>
                          <span>{requisition?.shippedTo?.city}</span>
                        </td>
                        <td>
                          <b>CATAGORY:</b>
                          {/* <br></br> */}
                          <span>SECURE</span>
                          <br></br>
                          <b>PRODUCT:</b>
                          {/* <br></br> */}
                          <span>VUN</span>
                        </td>
                      </tr>
                      <tr>
                        <td colSpan={2}>
                          <b className="underline">
                            RECEIVER'S DETAILS
                          </b>
                          <br></br>
                          <b>ADDRESS: </b><span>{requisition?.shippedTo?.address}</span>
                          <br></br>
                          <b>CITY: </b>{requisition?.shippedTo?.city}<b>, PIN:</b> {requisition?.shippedTo?.pincode}
                          <br></br>
                          <b>AUTHORIZED PERSON: </b><span>{requisition?.shippedTo?.ap1Name}</span>
                          <b>, PHONE: </b><span>{requisition?.shippedTo?.ap1Phone}</span>
                          <br></br>
                          <b>AUTHORIZED PERSON: </b><span>{requisition?.shippedTo?.ap2Name}</span>
                          <b>, PHONE: </b><span>{requisition?.shippedTo?.ap2Phone}</span>
                        </td>
                      </tr>
                      <tr>
                        <td colSpan={2}>
                          <b className="underline">SENDER'S DETAILS</b>
                          <br></br>
                          <b>ADDRESS: </b><span>{requisition?.originFrom?.address}</span>
                          <br></br>
                          <b>CITY: </b>{requisition?.originFrom?.city}<b>, PIN:</b> {requisition?.originFrom?.pincode}
                          <br></br>
                          <b>AUTHORIZED PERSON: </b><span>{requisition?.originFrom?.ap1Name}</span>
                          <b>, PHONE: </b><span>{requisition?.originFrom?.ap1Phone}</span>
                          <br></br>
                          <b>AUTHORIZED PERSON: </b><span>{requisition?.originFrom?.ap2Name}</span>
                          <b>, PHONE: </b><span>{requisition?.originFrom?.ap2Phone}</span>
                        </td>
                      </tr>
                      <tr>
                        <td colSpan={2} className="heightaddnew">
                          <b>SPECIAL INSTRUCTION</b>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          <b>
                            COLLECTED BY:<span></span>
                          </b>
                          <br></br>
                          <b>
                            EMPLOYEE ID:<span></span>
                          </b>
                          <br></br>
                          <b>
                            PICK UP DATE:<span></span>
                          </b>
                        </td>
                        <td>
                          <b>
                            EMPLOYEE STAMP AND SIGNATURE: <span></span>
                          </b>
                        </td>
                      </tr>

                      {/* <tr>
                        <td>New</td>
                        <td>123445</td>
                      </tr>
                      <tr>
                        <td>New</td>
                        <td>123445</td>
                      </tr>
                      <tr>
                        <td>New</td>
                        <td>123445</td>
                      </tr>
                      <tr>
                        <td>New</td>
                        <td>123445</td>
                      </tr> */}
                    </table>
                  </div>
                  <div className="n1">
                    <tr>
                      <td>
                        <b>
                          VOUCHER NO: <span>{requisition?.voucherNumber}</span>
                        </b>
                      </td>
                      <td>
                        <b>
                          NUMBER OF PIECES:<span>{requisition?.noOfPackages}</span>
                        </b>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <b className="underline mrtopunder">
                          GOODS DESCRIPTION
                        </b>
                        <br></br>
                        <tr>
                          <td className="insideboxsize">BOX NO</td>
                          <td className="insideboxsize">SEAL NO</td>
                          <td className="insideboxsize">GROSS WT. (KG)</td>
                          <td className="insideboxsize" colSpan={3}>
                            DIMENSIONS (IN CMS)
                          </td>
                        </tr>
                        <tr>
                          <td colSpan={3}></td>

                          <td className="insideboxsize">L </td>
                          <td className="insideboxsize">B</td>
                          <td className="insideboxsize">H</td>
                        </tr>
                        <tr>
                          <td className="insideboxsize"></td>
                          <td className="insideboxsize"></td>
                          <td className="insideboxsize"></td>
                          <td className="insideboxsize"></td>
                          <td className="insideboxsize"></td>
                          <td className="insideboxsize"></td>
                        </tr>
                        <br></br>

                        <b>
                          NET WEIGHT: <span>{requisition?.netWeight} Grams</span>
                        </b>
                        <br></br>
                        <b>
                          TOTAL VALUE: <span>₹ {requisition?.totalValue}</span>
                        </b>
                        <br></br>
                        <br></br>
                        <br></br>
                        <b>CHARBEALABEL WEIGHT</b>
                        <br></br>
                        <br></br>
                        <br></br>
                        <br></br>
                        <br></br>
                      </td>
                      <td>
                        <b className="underline mrtopunder">UNIQUE NUMBER</b>
                        <br></br>
                        <b>{requisition?.uniqueNo}</b>

                        <p className="mrtoparanew"></p>
                        <b className="boldnewborder">GROSS WT (IN G)</b>
                        <br></br>
                        <b>VERIFIED AT HUB</b>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <b>
                          COD TO COLLECT (IN INR) :<span>0.00</span>
                        </b>
                        <br></br>
                        <b>FREIGHT TO COLLECT (IN INR): *</b>
                        <br></br>
                        <br></br>
                        <br></br>
                        <b>
                          TRANSIT ENSURANCE COVERED BY: <span>{requisition?.insuranceDetail}</span>
                        </b>
                      </td>
                      <td>
                        <b>
                          Note: The higher of gross weight & volumetric weight,
                          as verified by Sequel at its logistic hub, shall be
                          considered as the final Chargeable weight for
                          commercial and invoicing purposes.
                        </b>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <b>VEHICLE No:</b>
                      </td>
                      <td>
                        <b>
                          Terms & Conditions: This consignment is subjected to
                          the terms & conditions as agreed in the specific
                          contract signed between the Client and Sequel
                          Logistics. In the absence of a specific contract, this
                          consignment shall be subjected to the latest terms &
                          conditions as published on the website. <br></br>
                          SENDER'S COPY 2/4
                        </b>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <b>SENDERS NAME:</b>
                        <br></br>
                        <b>MOBILE NO</b>
                      </td>
                      <td className="newheighkklk">
                        <b>SENDER'S STAMP & SIGNATURE</b>
                      </td>
                    </tr>
                    <tr>
                      <td colSpan={2}>
                        <b>
                          FEEDBACK<span></span>
                        </b>
                        <br></br>
                        <b>
                          COMMENTS<span></span>
                        </b>
                      </td>
                    </tr>
                  </div>
                </div>
              </div>
              <div className="tablerexquisitform nh">
                <div className="logoimg">
                  <img
                    src="./assets/images/sib-logo-2023-min.webp"
                    alt="image"
                    className="sandlogo"
                  ></img>
                  <img
                    src="./assets/images/pcchandrajewel.png"
                    alt="image"
                    className="sandlogo"
                  ></img>
                </div>
                {/* <h1 className="requisheader">Consignment Copy</h1> */}

                <div className="nn">
                  <div className="n">
                    <table>
                      <tr>
                        <td>
                          <b>BILL NO.: </b>
                          <br></br>
                          <span>{requisition?.billNo}</span>
                        </td>
                        <td>
                          <b>PICKUP AT: </b>
                          <br></br>
                          <span>{formatDatePlain(requisition?.requisitionDate)} ({requisition?.pickupTime})</span>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          <b>ORIGIN CITY: </b>
                          <br></br>
                          <span>{requisition?.originFrom?.city}</span>
                        </td>
                        <td>
                          <b>DESTINATION CITY: </b>
                          <br></br>
                          <span>{requisition?.shippedTo?.city}</span>
                        </td>
                      </tr>

                      <tr>
                        <td>
                          <b>DESTINATION HUB:</b>
                          <br></br>
                          <span>{requisition?.shippedTo?.city}</span>
                        </td>
                        <td>
                          <b>CATAGORY:</b>
                          {/* <br></br> */}
                          <span>SECURE</span>
                          <br></br>
                          <b>PRODUCT:</b>
                          {/* <br></br> */}
                          <span>VUN</span>
                        </td>
                      </tr>
                      <tr>
                        <td colSpan={2}>
                          <b className="underline">
                            RECEIVER'S DETAILS
                          </b>
                          <br></br>
                          <b>ADDRESS: </b><span>{requisition?.shippedTo?.address}</span>
                          <br></br>
                          <b>CITY: </b>{requisition?.shippedTo?.city}<b>, PIN:</b> {requisition?.shippedTo?.pincode}
                          <br></br>
                          <b>AUTHORIZED PERSON: </b><span>{requisition?.shippedTo?.ap1Name}</span>
                          <b>, PHONE: </b><span>{requisition?.shippedTo?.ap1Phone}</span>
                          <br></br>
                          <b>AUTHORIZED PERSON: </b><span>{requisition?.shippedTo?.ap2Name}</span>
                          <b>, PHONE: </b><span>{requisition?.shippedTo?.ap2Phone}</span>
                        </td>
                      </tr>
                      <tr>
                        <td colSpan={2}>
                          <b className="underline">SENDER'S DETAILS</b>
                          <br></br>
                          <b>ADDRESS: </b><span>{requisition?.originFrom?.address}</span>
                          <br></br>
                          <b>CITY: </b>{requisition?.originFrom?.city}<b>, PIN:</b> {requisition?.originFrom?.pincode}
                          <br></br>
                          <b>AUTHORIZED PERSON: </b><span>{requisition?.originFrom?.ap1Name}</span>
                          <b>, PHONE: </b><span>{requisition?.originFrom?.ap1Phone}</span>
                          <br></br>
                          <b>AUTHORIZED PERSON: </b><span>{requisition?.originFrom?.ap2Name}</span>
                          <b>, PHONE: </b><span>{requisition?.originFrom?.ap2Phone}</span>
                        </td>
                      </tr>
                      <tr>
                        <td colSpan={2} className="heightaddnew">
                          <b>SPECIAL INSTRUCTION</b>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          <b>
                            COLLECTED BY:<span></span>
                          </b>
                          <br></br>
                          <b>
                            EMPLOYEE ID:<span></span>
                          </b>
                          <br></br>
                          <b>
                            PICK UP DATE:<span></span>
                          </b>
                        </td>
                        <td>
                          <b>
                            EMPLOYEE STAMP AND SIGNATURE: <span></span>
                          </b>
                        </td>
                      </tr>

                      {/* <tr>
                        <td>New</td>
                        <td>123445</td>
                      </tr>
                      <tr>
                        <td>New</td>
                        <td>123445</td>
                      </tr>
                      <tr>
                        <td>New</td>
                        <td>123445</td>
                      </tr>
                      <tr>
                        <td>New</td>
                        <td>123445</td>
                      </tr> */}
                    </table>
                  </div>
                  <div className="n1">
                    <tr>
                      <td>
                        <b>
                          VOUCHER NO: <span>{requisition?.voucherNumber}</span>
                        </b>
                      </td>
                      <td>
                        <b>
                          NUMBER OF PIECES:<span>{requisition?.noOfPackages}</span>
                        </b>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <b className="underline mrtopunder">
                          GOODS DESCRIPTION
                        </b>
                        <br></br>
                        <tr>
                          <td className="insideboxsize">BOX NO</td>
                          <td className="insideboxsize">SEAL NO</td>
                          <td className="insideboxsize">GROSS WT. (KG)</td>
                          <td className="insideboxsize" colSpan={3}>
                            DIMENSIONS (IN CMS)
                          </td>
                        </tr>
                        <tr>
                          <td colSpan={3}></td>

                          <td className="insideboxsize">L </td>
                          <td className="insideboxsize">B</td>
                          <td className="insideboxsize">H</td>
                        </tr>
                        <tr>
                          <td className="insideboxsize"></td>
                          <td className="insideboxsize"></td>
                          <td className="insideboxsize"></td>
                          <td className="insideboxsize"></td>
                          <td className="insideboxsize"></td>
                          <td className="insideboxsize"></td>
                        </tr>
                        <br></br>

                        <b>
                          NET WEIGHT: <span>{requisition?.netWeight} Grams</span>
                        </b>
                        <br></br>
                        <b>
                          TOTAL VALUE: <span>₹ {requisition?.totalValue}</span>
                        </b>
                        <br></br>
                        <br></br>
                        <br></br>
                        <b>CHARBEALABEL WEIGHT</b>
                        <br></br>
                        <br></br>
                        <br></br>
                        <br></br>
                        <br></br>
                      </td>
                      <td>
                        <b className="underline mrtopunder">UNIQUE NUMBER</b>
                        <br></br>
                        <b>{requisition?.uniqueNo}</b>

                        <p className="mrtoparanew"></p>
                        <b className="boldnewborder">GROSS WT (IN G)</b>
                        <br></br>
                        <b>VERIFIED AT HUB</b>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <b>
                          COD TO COLLECT (IN INR) :<span>0.00</span>
                        </b>
                        <br></br>
                        <b>FREIGHT TO COLLECT (IN INR): *</b>
                        <br></br>
                        <br></br>
                        <br></br>
                        <b>
                          TRANSIT ENSURANCE COVERED BY: <span>{requisition?.insuranceDetail}</span>
                        </b>
                      </td>
                      <td>
                        <b>
                          Note: The higher of gross weight & volumetric weight,
                          as verified by Sequel at its logistic hub, shall be
                          considered as the final Chargeable weight for
                          commercial and invoicing purposes.
                        </b>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <b>VEHICLE No:</b>
                      </td>
                      <td>
                        <b>
                          Terms & Conditions: This consignment is subjected to
                          the terms & conditions as agreed in the specific
                          contract signed between the Client and Sequel
                          Logistics. In the absence of a specific contract, this
                          consignment shall be subjected to the latest terms &
                          conditions as published on the website. <br></br>
                          SENDER'S COPY 2/4
                        </b>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <b>SENDERS NAME:</b>
                        <br></br>
                        <b>MOBILE NO</b>
                      </td>
                      <td className="newheighkklk">
                        <b>SENDER'S STAMP & SIGNATURE</b>
                      </td>
                    </tr>
                    <tr>
                      <td colSpan={2}>
                        <b>
                          FEEDBACK<span></span>
                        </b>
                        <br></br>
                        <b>
                          COMMENTS<span></span>
                        </b>
                      </td>
                    </tr>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default ViewRequisition;
