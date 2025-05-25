import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router";
import { getRequisitionApi } from "../../apis/requisition";
import { getRequisition } from "../../redux/slices/RequisitionSlice";
import { useToast } from "../../hooks/useToast";
import Loading from "../../components/Loading";
import { ConfirmDialog } from "primereact/confirmdialog";
import { Toast } from "primereact/toast";
import useDateFormat from "../../hooks/useDateFormat";


const ViewRequisition = () => {
    const [loading, setLoading] = useState(false);
    const [requisition, setRequisition] = useState<any>({});


    const { requisitions, isFetchRequisition } = useSelector((state: any) => state.RequisitionSlice);

    const { requisitionId } = useParams();
    const dispatch = useDispatch();
    const { toast, show } = useToast();
    const { formatDatePlain } = useDateFormat();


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



    return (
        <>
            <ConfirmDialog />
            <Toast ref={toast} />
            {
                loading ? <Loading /> :
                    <div>
                        <div className='card'>
                            <div className='card-body'>
                                <img src="./assets/images/sib-logo-2023-min.webp" alt="image" className='sandlogo'></img>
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
                                                    <td>{formatDatePlain(requisition?.requisitionDate)}</td>
                                                </tr>
                                                {/* <tr>
                                                    <td className='fnwei'>Checked By</td>
                                                    <td>{requisition?.productRefNo}</td>
                                                </tr>
                                                <tr>
                                                    <td className='fnwei'>Date & Time</td>
                                                    <td>{requisition?.productRefNo}</td>
                                                </tr> */}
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
                            </div>
                        </div>
                    </div>
            }
        </>
    )
}

export default ViewRequisition