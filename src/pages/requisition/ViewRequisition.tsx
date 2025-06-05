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
                <h1 className="requisheader">Consignment Copy</h1>
                <div className="nn">
                  <div className="n">
                    <table>
                      <tr>
                        <td colSpan={2} className="fnwei">
                          Bill No: <span>{requisition?.billNo}</span>
                        </td>
                        <td colSpan={2} className="fnwei">
                          Unique No: <span>{requisition?.uniqueNo}</span>
                        </td>
                      </tr>
                      <tr>
                        <td className="fnwei" rowSpan={2}>
                          Origin Form:
                          <span>
                            <p className="mb-2">
                              {requisition?.originFrom?.address}
                            </p>
                            <ul className="list-group list-group-flush small mb-3">
                              <li className="list-group-item p-1">
                                <strong>
                                  1. {requisition?.originFrom?.ap1Name}, Mobile-
                                  {requisition?.originFrom?.ap1Phone}
                                </strong>
                              </li>
                              <li className="list-group-item p-1">
                                <strong>
                                  2. {requisition?.originFrom?.ap2Name}, Mobile-
                                  {requisition?.originFrom?.ap2Phone}
                                </strong>
                              </li>
                            </ul>
                          </span>
                        </td>
                        <td className="fnwei">Product Ref No</td>
                        <td colSpan={2}>
                          <span>{requisition?.productRefNo}</span>
                        </td>
                      </tr>
                      <tr>
                        <td className="fnwei">Product Description</td>
                        <td colSpan={2}>
                          <span>{requisition?.productDescription}</span>
                        </td>
                      </tr>
                      <tr>
                        <td className="fnwei">
                          SHIPPED TO:{" "}
                          <span>{requisition?.shippedTo?.name}</span>
                        </td>
                        <td colSpan={3}>
                          <p className="newbold">
                            Value:{" "}
                            <span>
                              {requisition?.products?.map(
                                (e: any) => e.productType + ", "
                              )}
                            </span>
                          </p>
                          <p className="newbold">
                            Weight:{" "}
                            <span>
                              {requisition?.products?.map(
                                (e: any) => `${e.quantity} (${e.unit}), `
                              )}
                            </span>{" "}
                          </p>
                          <p className="newbold">
                            Insurance Details:
                            <span>{requisition?.insuranceDetail}</span>
                          </p>
                        </td>
                      </tr>
                      <tr>
                        <td colSpan={4}>
                          {" "}
                          <p className="fnwei1">Delivery By</p>
                          <p className="newbold">
                            Name: <span>{requisition?.delhiveryBy}</span>
                          </p>
                          <p className="newbold mrtopq">
                            Date:{" "}
                            <span>
                              {formatDatePlain(requisition?.delhiveryDate)}
                            </span>
                          </p>
                          <p className="newbold">Stamp & Signature: </p>
                          {/* <p className='newbold'>Stamp</p> */}
                        </td>
                      </tr>
                      <tr>
                        <td colSpan={4}>
                          <p className="fnwei1">Received By</p>
                          <p className="newbold">
                            Name: <span>{requisition?.receiverName}</span>
                          </p>
                          <p className="newbold mrtopq">
                            Date:{" "}
                            <span>
                              {formatDatePlain(requisition?.receivedDate)}
                            </span>
                          </p>
                          <p className="newbold">Stamp & Signature: </p>
                        </td>
                      </tr>
                      <tr>
                        <td colSpan={4}>
                          <p className="fnwei1">Custodian </p>
                          <p className="newbold">
                            Date: <span></span>
                          </p>
                          <p className="newbold mrtopq">
                            Name: <span></span>
                          </p>
                          <p className="newbold">Stamp & Signature: </p>
                        </td>
                      </tr>
                    </table>
                  </div>
                  <div className="n1">
                    <table>
                      <tr>
                        <td className="fnwei">Consignment Date</td>
                        <td>
                          <span>
                            {" "}
                            {formatDatePlain(requisition?.requisitionDate)}
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td className="fnwei">Requisition Date</td>
                        <td>
                          <span>{formatDatePlain(requisition?.createdAt)}</span>
                        </td>
                      </tr>
                      <tr>
                        <td className="fnwei">Origin City</td>
                        <td>
                          <span>{requisition?.originCity}</span>
                        </td>
                      </tr>
                      <tr>
                        <td className="fnwei">Origin Hub</td>
                        <td>
                          <span>{requisition?.originHub}</span>
                        </td>
                      </tr>
                      <tr>
                        <td className="fnwei">Destination City</td>
                        <td>
                          <span>{requisition?.destinationCity}</span>
                        </td>
                      </tr>
                      <tr>
                        <td className="fnwei">Delivery Route No</td>
                        <td>
                          <span>{requisition?.delhiveryRouteNo?.name}</span>
                        </td>
                      </tr>
                      <tr>
                        <td className="fnwei">S&IB Service</td>
                        <td>
                          <span>{requisition?.snibService}</span>
                        </td>
                      </tr>
                      <tr>
                        <td className="fnwei">E-way Bill</td>
                        <td>
                          <span>{requisition?.eWayBill}</span>
                        </td>
                      </tr>
                      <tr>
                        <td className="fnwei">Total Value</td>
                        <td>
                          <span>{requisition?.totalValue}</span>
                        </td>
                      </tr>
                      <tr>
                        <td className="fnwei">Insured by</td>
                        <td>
                          <span>{requisition?.insuredBy}</span>
                        </td>
                      </tr>
                      <tr>
                        <td className="fnwei">Liability Type</td>
                        <td>
                          <span>{requisition?.liabilityType}</span>
                        </td>
                      </tr>
                      <tr>
                        <td className="fnwei">Net Weight(gm)</td>
                        <td>
                          <span>{requisition?.netWeight}</span>
                        </td>
                      </tr>
                      <tr>
                        <td className="fnwei">Cust Gross Weight(gm)</td>
                        <td>
                          <span>{requisition?.custGrossWeight}</span>
                        </td>
                      </tr>
                      <tr>
                        <td className="fnwei">No.of Packages</td>
                        <td>
                          <span>{requisition?.noOfPackages}</span>
                        </td>
                      </tr>
                      <tr>
                        <td className="fnwei">Others Information</td>
                        <td>
                          <span>{requisition?.othersInfo}</span>
                        </td>
                      </tr>
                      <tr>
                        <td className="fnwei">Additional Information</td>
                        <td>
                          <span>{requisition?.additionalInfo}</span>
                        </td>
                      </tr>
                    </table>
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
