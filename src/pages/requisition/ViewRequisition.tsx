import { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router";
import { getRequisitionApi, printRequisitionApi } from "../../apis/requisition";
import { getRequisition, updateRequisition } from "../../redux/slices/RequisitionSlice";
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


    const { requisitions, isFetchRequisition } = useSelector((state: any) => state.RequisitionSlice);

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
    }

    const getRequisitionHandle = async () => {
        try {
            setLoading(true);
            const request: any = await getRequisitionApi();
            const response = await request.json();

            if (request.status === 200) {
                dispatch(getRequisition(response.getData));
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
        setRequisition(requisitions.find((requisition: any) => requisition._id === requisitionId));
    }, [requisitionId, requisitions]);


    useEffect(() => {
        console.log(requisition);
    }, [requisition])


    useEffect(() => {
        if (isFetchRequisition === false) {
            getRequisitionHandle();
        }
    }, [])

    const handlePrint = useReactToPrint({
        //@ts-ignore
        contentRef: printComponentRef,
        documentTitle: `Requisition-${requisition?.billNo}`,
        onAfterPrint: () => {
            printRequisitionHandle();
            show("success", "Success", "Requisition printed successfully!")
        },
    });

    
    return (
        <>
            <ConfirmDialog />
            <Toast ref={toast} />
            {
                loading ? <Loading /> :
                    (<div >
                        {
                            checkPermission('print_consignment') && requisition.approveStatus === 'Approved' ? (
                                checkPermission('no_limit_print_consignment') || requisition.printCount < 2 ? (
                                    <div className="d-flex justify-content-end">
                                        <button className="btn btn-success mb-4" onClick={() => handlePrint()}>
                                            <FaPrint /> Print
                                        </button>
                                    </div>
                                ) : (
                                    <h5 className="text-danger text-center">You have reached the maximum print limit.</h5>
                                )
                            ) : null
                        }


                        <div ref={printComponentRef} className='card'>
                            <div className='card-body'>
                                <div className="logoimg">
                                    <img src="./assets/images/sib-logo-2023-min.webp" alt="image" className='sandlogo'></img>
                                    <img src="./assets/images/pcchandrajewel.png" alt="image" className='sandlogo'></img>
                                </div>
                                <h1 className='requisheader'>Consignment Copy</h1>
                                <div className='tablerexquisitform'>
                                    <div className='nn'>
                                        <div className='n'>
                                            <table >
                                                <tr>
                                                    <td colSpan={2} className='fnwei'>Bill No: {requisition?.billNo}</td>
                                                    <td colSpan={2} className='fnwei'>Unique No: {requisition?.uniqueNo}</td>
                                                </tr>
                                                <tr>
                                                    <td className='fnwei' rowSpan={2} >
                                                        Origin Form: {requisition?.originFrom?.name}
                                                    </td>
                                                    <td className='fnwei' >
                                                        Product Ref No
                                                    </td>
                                                    <td colSpan={2}>
                                                        {requisition?.productRefNo}
                                                    </td>
                                                </tr>
                                                <tr>
                                                    <td className='fnwei'>
                                                        Product Description
                                                    </td>
                                                    <td colSpan={2}>
                                                        {requisition?.productDescription}
                                                    </td>
                                                </tr>
                                                <tr>
                                                    <td className='fnwei' >
                                                        SHIPPED TO: {requisition?.shippedTo?.name}
                                                    </td>
                                                    <td colSpan={3}>
                                                        <p className='newbold'>Value: <span>{requisition?.value}</span></p>
                                                        <p className='newbold'>Weight: <span>{requisition?.weight}</span> </p>
                                                        <p className='newbold'>Insurance Details:<span>{requisition?.insuranceDetail}</span></p>
                                                    </td>
                                                </tr>
                                                <tr>
                                                    <td colSpan={4} > <p className='fnwei1'>Delivery By</p>
                                                        <p className='newbold'>Name: <span>{requisition?.delhiveryBy}</span></p>
                                                        <p className='newbold mrtopq'>Date: <span>{formatDatePlain(requisition?.delhiveryDate)}</span></p>
                                                        <p className='newbold mttopsignature'>Stamp & Signature: </p>
                                                        {/* <p className='newbold'>Stamp</p> */}
                                                    </td>

                                                </tr>
                                                {/* <tr>
                                                    <td colSpan={4}><p className='fnwei1'>Delivery By </p>
                                                        <p className='newbold mrtopq'>Date: </p>
                                                        <p className='newbold'>Name:</p>
                                                        <p className='newbold'>Signature</p>
                                                    </td>
                                                </tr> */}
                                                <tr>
                                                    <td colSpan={4}><p className='fnwei1'>Received By</p>
                                                        <p className='newbold'>Name: <span>{requisition?.receiverName}</span></p>
                                                        <p className='newbold mrtopq'>Date: <span>{formatDatePlain(requisition?.receivedDate)}</span></p>
                                                        <p className='newbold mttopsignature'>Stamp & Signature: </p>

                                                    </td>
                                                </tr>
                                                <tr>
                                                    <td colSpan={4}><p className='fnwei1'>Custodian </p>
                                                        <p className='newbold'>Date: <span></span></p>
                                                        <p className='newbold mrtopq'>Name: <span></span></p>
                                                        <p className='newbold mttopsignature'>Stamp & Signature: </p>

                                                    </td>
                                                </tr>
                                                {/* <tr>
                                                    <td colSpan={2}><p className='fnwei1'>Received By</p>
                                                        <p className='newbold'>Date: <span>{formatDatePlain(requisition?.receivedDate)}</span></p>
                                                        <p className='newbold'>Name: <span>{requisition?.receiverName}</span></p>
                                                        <p className='newbold signt'>Signature</p>

                                                    </td>
                                                    <td colSpan={2}><p className='fnwei1'>Delivery By </p>
                                                        <p className='newbold'>Date: </p>
                                                        <p className='newbold'>Name: </p>
                                                        <p className='newbold signt'>Signature</p>
                                                    </td>
                                                </tr> */}
                                                {/* <tr>
                                                    <td colSpan={2}> <p className='newbold stamp1' >Stamp</p></td>
                                                    <td colSpan={2}><p className='newbold stamp1' >Stamp</p></td>
                                                </tr> */}
                                            </table>
                                        </div>
                                        <div className='n1'>
                                            <table >
                                                <tr>
                                                    <td className='fnwei'>Consignment Date</td>
                                                    <td>{formatDatePlain(requisition?.requisitionDate)}</td>
                                                </tr>
                                                <tr>
                                                    <td className='fnwei'>Requisition Date</td>
                                                    <td>{formatDatePlain(requisition?.createdAt)}</td>
                                                </tr>
                                                <tr>
                                                    <td className='fnwei'>Origin City</td>
                                                    <td>{requisition?.originCity}</td>
                                                </tr>
                                                <tr>
                                                    <td className='fnwei'>Origin Hub</td>
                                                    <td>{requisition?.originHub}</td>
                                                </tr>
                                                <tr>
                                                    <td className='fnwei'>Destination City</td>
                                                    <td>{requisition?.destinationCity}</td>
                                                </tr>
                                                <tr>
                                                    <td className='fnwei'>Delivery Route No</td>
                                                    <td>{requisition?.delhiveryRouteNo?.name}</td>
                                                </tr>
                                                <tr>
                                                    <td className='fnwei'>SNIB Service</td>
                                                    <td>{requisition?.snibService}</td>
                                                </tr>
                                                <tr>
                                                    <td className='fnwei'>E-way Bill</td>
                                                    <td>{requisition?.eWayBill}</td>
                                                </tr>
                                                <tr>
                                                    <td className='fnwei'>Total Value</td>
                                                    <td>{requisition?.totalValue}</td>
                                                </tr>
                                                <tr>
                                                    <td className='fnwei'>Insured by</td>
                                                    <td>{requisition?.insuredBy}</td>
                                                </tr>
                                                <tr>
                                                    <td className='fnwei'>Liability Type</td>
                                                    <td>{requisition?.liabilityType}</td>
                                                </tr>
                                                <tr>
                                                    <td className='fnwei'>Net Weight(gm)</td>
                                                    <td>{requisition?.netWeight}</td>
                                                </tr>
                                                <tr>
                                                    <td className='fnwei'>Cust Gross Weight(gm)</td>
                                                    <td>{requisition?.custGrossWeight}</td>
                                                </tr>
                                                <tr>
                                                    <td className='fnwei'>No.of Packages</td>
                                                    <td>{requisition?.noOfPackages}</td>
                                                </tr>
                                                <tr>
                                                    <td className='fnwei'>Others Type</td>
                                                    <td>{requisition?.othersInfo}</td>
                                                </tr>
                                                <tr>
                                                    <td className='fnwei'>Additional Information</td>
                                                    <td>{requisition?.additionalInfo}</td>
                                                </tr>
                                            </table>
                                        </div>
                                    </div>
                                </div>

                                <div className='tablerexquisitform nh'>
                                    <div className="logoimg">
                                        <img src="./assets/images/sib-logo-2023-min.webp" alt="image" className='sandlogo'></img>
                                        <img src="./assets/images/pcchandrajewel.png" alt="image" className='sandlogo'></img>
                                    </div>
                                    <h1 className='requisheader'>Consignment Copy</h1>
                                    <div className='nn'>
                                        <div className='n'>
                                            <table >
                                                <tr>
                                                    <td colSpan={2} className='fnwei'>Bill No: {requisition?.billNo}</td>
                                                    <td colSpan={2} className='fnwei'>Unique No: {requisition?.uniqueNo}</td>
                                                </tr>
                                                <tr>
                                                    <td className='fnwei' rowSpan={2} >
                                                        Origin Form: {requisition?.originFrom?.name}
                                                    </td>
                                                    <td className='fnwei' >
                                                        Product Ref No
                                                    </td>
                                                    <td colSpan={2}>
                                                        {requisition?.productRefNo}
                                                    </td>
                                                </tr>
                                                <tr>
                                                    <td className='fnwei'>
                                                        Product Description
                                                    </td>
                                                    <td colSpan={2}>
                                                        {requisition?.productDescription}
                                                    </td>
                                                </tr>
                                                <tr>
                                                    <td className='fnwei' >
                                                        SHIPPED TO: {requisition?.shippedTo?.name}
                                                    </td>
                                                    <td colSpan={3}>
                                                        <p className='newbold'>Value: <span>{requisition?.value}</span></p>
                                                        <p className='newbold'>Weight: <span>{requisition?.weight}</span> </p>
                                                        <p className='newbold'>Insurance Details:<span>{requisition?.insuranceDetail}</span></p>
                                                    </td>
                                                </tr>
                                                <tr>
                                                    <td colSpan={4} > <p className='fnwei1'>Delivery By</p>
                                                        <p className='newbold'>Name: <span>{requisition?.delhiveryBy}</span></p>
                                                        <p className='newbold mrtopq'>Date: <span>{formatDatePlain(requisition?.delhiveryDate)}</span></p>
                                                        <p className='newbold'>Stamp & Signature: </p>
                                                        {/* <p className='newbold'>Stamp</p> */}
                                                    </td>

                                                </tr>
                                                {/* <tr>
                                                    <td colSpan={4}><p className='fnwei1'>Delivery By </p>
                                                        <p className='newbold mrtopq'>Date: </p>
                                                        <p className='newbold'>Name:</p>
                                                        <p className='newbold'>Signature</p>
                                                    </td>
                                                </tr> */}
                                                <tr>
                                                    <td colSpan={4}><p className='fnwei1'>Received By</p>
                                                        <p className='newbold'>Name: <span>{requisition?.receiverName}</span></p>
                                                        <p className='newbold mrtopq'>Date: <span>{formatDatePlain(requisition?.receivedDate)}</span></p>
                                                        <p className='newbold'>Stamp & Signature: </p>

                                                    </td>
                                                </tr>
                                                <tr>
                                                    <td colSpan={4}><p className='fnwei1'>Custodian </p>
                                                        <p className='newbold'>Date: <span></span></p>
                                                        <p className='newbold mrtopq'>Name: <span></span></p>
                                                        <p className='newbold'>Stamp & Signature: </p>

                                                    </td>
                                                </tr>
                                                {/* <tr>
                                                    <td colSpan={2}><p className='fnwei1'>Received By</p>
                                                        <p className='newbold'>Date: <span>{formatDatePlain(requisition?.receivedDate)}</span></p>
                                                        <p className='newbold'>Name: <span>{requisition?.receiverName}</span></p>
                                                        <p className='newbold signt'>Signature</p>

                                                    </td>
                                                    <td colSpan={2}><p className='fnwei1'>Delivery By </p>
                                                        <p className='newbold'>Date: </p>
                                                        <p className='newbold'>Name: </p>
                                                        <p className='newbold signt'>Signature</p>
                                                    </td>
                                                </tr> */}
                                                {/* <tr>
                                                    <td colSpan={2}> <p className='newbold stamp1' >Stamp</p></td>
                                                    <td colSpan={2}><p className='newbold stamp1' >Stamp</p></td>
                                                </tr> */}
                                            </table>
                                        </div>
                                        <div className='n1'>
                                            <table >
                                                <tr>
                                                    <td className='fnwei'>Consignment Date</td>
                                                    <td>{formatDatePlain(requisition?.requisitionDate)}</td>
                                                </tr>
                                                <tr>
                                                    <td className='fnwei'>Requisition Date</td>
                                                    <td>{formatDatePlain(requisition?.createdAt)}</td>
                                                </tr>
                                                <tr>
                                                    <td className='fnwei'>Origin City</td>
                                                    <td>{requisition?.originCity}</td>
                                                </tr>
                                                <tr>
                                                    <td className='fnwei'>Origin Hub</td>
                                                    <td>{requisition?.originHub}</td>
                                                </tr>
                                                <tr>
                                                    <td className='fnwei'>Destination City</td>
                                                    <td>{requisition?.destinationCity}</td>
                                                </tr>
                                                <tr>
                                                    <td className='fnwei'>Delivery Route No</td>
                                                    <td>{requisition?.delhiveryRouteNo?.name}</td>
                                                </tr>
                                                <tr>
                                                    <td className='fnwei'>S&IB Service</td>
                                                    <td>{requisition?.snibService}</td>
                                                </tr>
                                                <tr>
                                                    <td className='fnwei'>E-way Bill</td>
                                                    <td>{requisition?.eWayBill}</td>
                                                </tr>
                                                <tr>
                                                    <td className='fnwei'>Total Value</td>
                                                    <td>{requisition?.totalValue}</td>
                                                </tr>
                                                <tr>
                                                    <td className='fnwei'>Insured by</td>
                                                    <td>{requisition?.insuredBy}</td>
                                                </tr>
                                                <tr>
                                                    <td className='fnwei'>Liability Type</td>
                                                    <td>{requisition?.liabilityType}</td>
                                                </tr>
                                                <tr>
                                                    <td className='fnwei'>Net Weight(gm)</td>
                                                    <td>{requisition?.netWeight}</td>
                                                </tr>
                                                <tr>
                                                    <td className='fnwei'>Cust Gross Weight(gm)</td>
                                                    <td>{requisition?.custGrossWeight}</td>
                                                </tr>
                                                <tr>
                                                    <td className='fnwei'>No.of Packages</td>
                                                    <td>{requisition?.noOfPackages}</td>
                                                </tr>
                                                <tr>
                                                    <td className='fnwei'>Others Information</td>
                                                    <td>{requisition?.othersInfo}</td>
                                                </tr>
                                                <tr>
                                                    <td className='fnwei'>Additional Information</td>
                                                    <td>{requisition?.additionalInfo}</td>
                                                </tr>
                                            </table>
                                        </div>
                                    </div>

                                </div>
                            </div>
                        </div>
                    </div>)
            }
        </>
    )
}

export default ViewRequisition