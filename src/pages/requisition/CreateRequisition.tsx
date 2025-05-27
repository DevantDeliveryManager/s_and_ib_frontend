import { ConfirmDialog, confirmDialog } from "primereact/confirmdialog";
import { useEffect, useState } from "react"
import { saveRequisitionApi } from "../../apis/requisition";
import { useToast } from "../../hooks/useToast";
import { Toast } from "primereact/toast";
import Loading from "../../components/Loading";
import { Dialog } from "primereact/dialog";
import { useDispatch, useSelector } from "react-redux";
import { getLocationionApi } from "../../apis/location";
import { getLocation } from "../../redux/slices/Location";
import { getEmployeeApi } from "../../apis/employee";
import { getEmployee } from "../../redux/slices/EmployeeSlice";
import { saveRequisition } from "../../redux/slices/RequisitionSlice";
import { getRouteApi } from "../../apis/route";
import { getRoute } from "../../redux/slices/RouteSlice";
import { Dropdown } from "primereact/dropdown";
import { FaMinus, FaPlus } from "react-icons/fa6";


const CreateRequisition = () => {
    // ========== LOCAL STATES ==========
    const [loading, setLoading] = useState(false);
    const [visible, setVisible] = useState(false);
    const [locations, setLocations] = useState<any>([]);
    const [products, setProducts] = useState([{}]);

    const [formData, setFormData] = useState({
        billNo: 'f', requisitionDate: '', productRefNo: '', productDescription: '', originFrom: '', originCity: '', originHub: '', shippedTo: '', destinationCity: '', value: '', weight: '', delhiveryRouteNo: '', delhiveryDate: '', delhiveryBy: '', receiverName: '', receivedDate: '', insuranceDetail: '', snibService: '', eWayBill: '', totalValue: '', insuredBy: '', liabilityType: '', netWeight: '', custGrossWeight: '', noOfPackages: '', othersInfo: '', additionalInfo: '', routeList: []
    });
    const [routeList, setRouteList] = useState<any>([{ deliveryPartner: '', pickupFrom: '', pickupDate: '', dropOutAt: '', dropOutDate: '' }]);

    const [formError, setFormError] = useState({ billNo: false, requisitionDate: false, productRefNo: false, productDescription: false, originFrom: false, originCity: false, originHub: false, shippedTo: false, destinationCity: false, value: false, weight: false, delhiveryRouteNo: false, delhiveryDate: false, delhiveryBy: false, receiverName: false, receivedDate: false, insuranceDetail: false, snibService: false, eWayBill: false, totalValue: false, insuredBy: false, liabilityType: false, netWeight: false, custGrossWeight: false, noOfPackages: false, othersInfo: false, additionalInfo: false });

    const [originForm, setOriginForm] = useState<any>(null);
    const [shippedTo, setShippedTo] = useState<any>(null);

    // =========== GLOBAL STATES (REDUX) ============
    const { location, isFetchLocation } = useSelector((state: any) => state.LocationSlice);
    const { employees, isFetchEmployee } = useSelector((state: any) => state.EmployeeSlice);
    const { route, isFetchRoute } = useSelector((state: any) => state.RouteSlice);

    // =========== HOOKS ===========
    const { toast, show } = useToast();
    const dispatch = useDispatch();



    // =========== FOR SEARCHABLE DROPDOWN ============
    const selectedCountryTemplate = (option: any, props: any) => {
        if (option) {
            return (
                <div className="flex align-items-center">
                    <div>{option.name}</div>
                </div>
            );
        }
        return <span>{props.placeholder}</span>;
    };
    const countryOptionTemplate = (option: any) => {
        return (
            <div className="flex align-items-center">
                <div>{option.name}</div>
            </div>
        );
    };

    // ============ FORM DATA HANDLER ===========
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData((prevData) => {
            const updatedData = { ...prevData, [name]: value };

            if (name === 'requisitionDate') { updatedData.delhiveryDate = ''; updatedData.receivedDate = ''; }
            if (name === 'delhiveryDate') updatedData.receivedDate = '';

            return updatedData;
        });

        setFormError((prevError) => ({
            ...prevError,
            [name]: !validateField(name, value)
        }));
    };

    // =========== FORM VALIDATION ============
    const validateField = (name: String, value: String | any[]): boolean => {
        switch (name) {
            case "routeList":
                return value.length > 0;

            case "othersInfo":
                return value.length > 0 && value.length < 250;

            case "additionalInfo":
                return value.length > 0 && value.length < 250;

            default:
                // @ts-ignore
                return value.trim().length > 0;
        }
    };

    // ============ ADD PRODUCT HANDLER ============
    const addProductField = () => {
        setProducts((pre) => ([...pre, {}]))
    }

    const removeProductField = (index: any) => {
        if (products.length === 1) {
            show("warn", "Warning!", "At least one product is required");
            return;
        }
        const updatedProducts = [...products];
        updatedProducts.splice(index, 1);
        setProducts(updatedProducts);
    }

    // ============ MULTIPLE DELIVERY HANDLER ============
    const addRoute = () => {
        if (routeList[routeList.length - 1].deliveryPartner === '' || routeList[routeList.length - 1].pickupFrom === '' || routeList[routeList.length - 1].pickupDate === '' || routeList[routeList.length - 1].dropOutAt === '' || routeList[routeList.length - 1].dropOutDate === '') {
            show("warn", "Warning!", "Please fill all the fields");
            return;
        }
        setRouteList((prevData: any) => ([...prevData, { deliveryPartner: '', pickupFrom: '', pickupDate: '', dropOutAt: '', dropOutDate: '' }]));
    }

    const removeRoute = (index: number) => {
        if (routeList.length === 1) {
            show("warn", "Warning!", "At least one route is required");
            return;
        }
        const updatedRoutes = [...routeList];
        updatedRoutes.splice(index, 1);
        setRouteList(updatedRoutes);
    }

    const handleChangeRoute = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>, index: number) => {
        const { name, value } = e.target;
        const updatedRoutes = [...routeList];
        updatedRoutes[index][name] = value;

        if (name === 'pickupDate') updatedRoutes[index].dropOutDate = '';

        setRouteList(updatedRoutes);
    };

    // ============= FORM SUBMISSION ============
    const updateRouteList = (e: React.FormEvent) => {
        e.preventDefault();

        // form validation
        const errors: any = {};
        let isValid = true;
        for (const [key, value] of Object.entries(formData)) {
            const fieldIsValid = validateField(key, value);
            errors[key] = !fieldIsValid;
            if (!fieldIsValid) isValid = false;
        }
        setFormError(errors);
        if (!isValid) return;
        setVisible(true);
    }

    const saveRequisitionHandle = () => {
        // form validation
        const errors: any = {};
        let isValid = true;
        for (const [key, value] of Object.entries(formData)) {
            const fieldIsValid = validateField(key, value);
            errors[key] = !fieldIsValid;
            if (!fieldIsValid) isValid = false;
        }
        setFormError(errors);
        if (!isValid) { setVisible(false); return };

        if (routeList[routeList.length - 1].deliveryPartner === '' || routeList[routeList.length - 1].pickupFrom === '' || routeList[routeList.length - 1].pickupDate === '' || routeList[routeList.length - 1].dropOutAt === '' || routeList[routeList.length - 1].dropOutDate === '') {
            show("warn", "Warning!", "Please fill all the fields");
            return;
        }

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
                try {
                    const request: any = await saveRequisitionApi(formData);
                    const response = await request.json();
                    if (request.status === 200) {
                        dispatch(saveRequisition(response.requisition));
                        show("success", "Done", response.message);
                        setRouteList([{ deliveryPartner: '', pickupFrom: '', pickupDate: '', dropOutAt: '', dropOutDate: '' }]);
                        setFormData(
                            {
                                billNo: '', requisitionDate: '', productRefNo: '', productDescription: '', originFrom: '', originCity: '', originHub: '', shippedTo: '', destinationCity: '', value: '', weight: '', delhiveryRouteNo: '', delhiveryDate: '', delhiveryBy: '', receiverName: '', receivedDate: '', insuranceDetail: '', snibService: '', eWayBill: '', totalValue: '', insuredBy: '', liabilityType: '', netWeight: '', custGrossWeight: '', noOfPackages: '', othersInfo: '', additionalInfo: '', routeList: []
                            }
                        );
                        setVisible(false);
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

    // ============ GET API CALLS ============
    const getLocationionHandle = async () => {
        try {
            setLoading(true);
            const request: any = await getLocationionApi();
            const response = await request.json();

            if (request.status === 200) {
                dispatch(getLocation(response.getData));
            } else {
                show("info", "Sorry!", response.message);
            }
        } catch (error: any) {
            show("error", "Sorry!", error.message);
        } finally {
            setLoading(false);
        }
    }

    const getEmployeeHandle = async () => {
        try {
            setLoading(true);
            const request: any = await getEmployeeApi();
            const response = await request.json();
            if (request.status === 200) {
                dispatch(getEmployee(response.getData));
            } else {
                show("info", "Sorry!", response.message);
            }
        } catch (error: any) {
            show("error", "Sorry!", error.message);
        } finally {
            setLoading(false);
        }
    }

    const getRouteionHandle = async () => {
        try {
            setLoading(true);
            const request: any = await getRouteApi();
            const response = await request.json();

            if (request.status === 200) {
                dispatch(getRoute(response.getData));
            } else {
                show("info", "Sorry!", response.message);
            }
        } catch (error: any) {
            show("error", "Sorry!", error.message);
        } finally {
            setLoading(false);
        }
    }

    // ============ USE EFFECTS ============
    useEffect(() => {
        setFormData((prevData) => ({
            ...prevData,
            routeList: routeList
        }));
    }, [routeList])

    useEffect(() => {
        console.log(formData);
    }, [formData])

    useEffect(() => {
        const formattedLocation = location.map((item: any) => ({
            name: item.name,
            code: item._id
        }));
        setLocations(formattedLocation);
    }, [location]);

    useEffect(() => {
        setFormData((prevData) => ({
            ...prevData,
            originFrom: originForm ? originForm.code : '',
            shippedTo: shippedTo ? shippedTo.code : ''
        }));
    }, [originForm, shippedTo])

    useEffect(() => {
        if (isFetchLocation === false) {
            getLocationionHandle();
        }
        if (isFetchEmployee === false) {
            getEmployeeHandle();
        }
        if (isFetchRoute === false) {
            getRouteionHandle();
        }
    }, []);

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
                                            onSubmit={(e) => updateRouteList(e)}
                                        >
                                            <fieldset>
                                                <div className='row'>

                                                    <div className='col-lg-12'>
                                                        <h3 className='nameheadnew'><i className="fa-solid fa-cube newflat"></i>Primary details</h3>
                                                    </div>

                                                    <div className='col-lg-3'>
                                                        <div className="form-group">
                                                            <label htmlFor="Date">Consignment Date<span className="text-danger">*</span></label>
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

                                                    <div className='col-lg-3'>
                                                        <div className="form-group">
                                                            <label htmlFor="Origin Form">Origin Form<span className="text-danger">*</span></label>

                                                            {/* <select id="Origin Form" className={`form-control form-control-lg ${formError.originFrom ? 'is-invalid' : ''}`}
                                                                name="originFrom"
                                                                value={formData.originFrom}
                                                                onChange={(e: any) => handleChange(e)}
                                                            >
                                                                <option value="">Select an origin</option>
                                                                {
                                                                    location.map((item: any, index: number) => (
                                                                        <option key={index} value={item._id}>{item.name}</option>
                                                                    ))
                                                                }
                                                            </select> */}

                                                            <div className="card flex justify-content-center">
                                                                <Dropdown value={originForm} onChange={(e) => setOriginForm(e.value)} options={locations} optionLabel="name" placeholder="Select origin from location"
                                                                    filter valueTemplate={selectedCountryTemplate} itemTemplate={countryOptionTemplate} className="" />
                                                            </div>

                                                            {
                                                                formError.originFrom && <p className="text-danger float-right mr-1">Origin from location is required</p>
                                                            }
                                                        </div>
                                                    </div>

                                                    <div className='col-lg-3'>
                                                        <div className="form-group">
                                                            <label htmlFor="To be shipped to">Shipped to<span className="text-danger">*</span></label>
                                                            {/* <select id="To be shipped to" className={`form-control form-control-lg ${formError.shippedTo ? 'is-invalid' : ''}`}
                                                                name="shippedTo"
                                                                value={formData.shippedTo}
                                                                onChange={(e: any) => handleChange(e)}
                                                            >
                                                                <option value="">Select shipped to</option>
                                                                {
                                                                    location.map((item: any, index: number) => (
                                                                        <option key={index} value={item._id}>{item.name}</option>
                                                                    ))
                                                                }
                                                            </select> */}

                                                            <div className="card flex justify-content-center">
                                                                <Dropdown value={shippedTo} onChange={(e) => setShippedTo(e.value)} options={locations} optionLabel="name" placeholder="Select shipped to location"
                                                                    filter valueTemplate={selectedCountryTemplate} itemTemplate={countryOptionTemplate} className="" />
                                                            </div>

                                                            {
                                                                formError.shippedTo && <p className="text-danger float-right mr-1">Shipped to location is required</p>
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
                                                                placeholder="eg. PRD-00123"
                                                                value={formData.productRefNo}
                                                                onChange={(e) => handleChange(e)}
                                                            />
                                                            {
                                                                formError.productRefNo && <p className="text-danger float-right mr-1">Product ref no. is required</p>
                                                            }
                                                        </div>
                                                    </div>




                                                    <div className="border rounded px-4 pt-4 mb-4 col-lg-12">
                                                        {
                                                            products.map((product: any, index: number) => (
                                                                <div className="row">
                                                                    <div className='col-lg-3'>
                                                                        <div className="form-group">
                                                                            <label htmlFor="Value">Product<span className="text-danger">*</span></label>
                                                                            <select id="To be shipped to" className={`form-control form-control-lg`}
                                                                            >
                                                                                <option value="">Select product type</option>
                                                                                <option value="Gold">Gold</option>
                                                                                <option value="White Gold">White Gold</option>
                                                                                <option value="Diamond">Diamond</option>
                                                                                <option value="platinum">Platinum</option>
                                                                            </select>
                                                                        </div>
                                                                    </div>
                                                                    <div className='col-lg-3'>
                                                                        <div className="form-group">
                                                                            <label htmlFor="Value">Value<span className="text-danger">*</span></label>
                                                                            <input
                                                                                id="Value"
                                                                                className={`form-control`}
                                                                                type="number"
                                                                                placeholder="eg. 100"
                                                                            />
                                                                        </div>
                                                                    </div>
                                                                    <div className='col-lg-2'>
                                                                        <div className="form-group">
                                                                            <label htmlFor="Weight">Unit<span className="text-danger">*</span></label>
                                                                            <select id="To be shipped to" className={`form-control form-control-lg`}>
                                                                                <option value="">Select product unit</option>
                                                                                <option value="Gram">Gram</option>
                                                                                <option value="Carat">Carat</option>
                                                                            </select>
                                                                        </div>
                                                                    </div>
                                                                    <div className='col-lg-2'>
                                                                        <div className="form-group">
                                                                            <label htmlFor="Weight">Total Amount<span className="text-danger">*</span></label>
                                                                            <input
                                                                                id="Weight"
                                                                                className={`form-control`}
                                                                                type="number"
                                                                                placeholder="eg. 590000"
                                                                            />
                                                                        </div>
                                                                    </div>
                                                                    {
                                                                        (products.length == index + 1) ? (
                                                                            < div className='col-lg-2'>
                                                                                <a className="btn btn-info mt-4" onClick={addProductField}><FaPlus /> Add</a>
                                                                            </div>
                                                                        ) : (
                                                                            <div className='col-lg-2'>
                                                                                <a className="btn btn-danger mt-4" onClick={() => removeProductField(index)}><FaMinus /> Remove</a>
                                                                            </div>
                                                                        )
                                                                    }
                                                                </div>
                                                            ))}
                                                    </div>
                                                    <hr />




                                                    <div className='col-lg-3'>
                                                        <div className="form-group">
                                                            <label htmlFor="Value">Value<span className="text-danger">*</span></label>
                                                            <input
                                                                id="Value"
                                                                className={`form-control ${formError.value ? 'is-invalid' : ''}`}
                                                                type="text"
                                                                name="value"
                                                                placeholder="eg. 100"
                                                                value={formData.value}
                                                                onChange={(e) => handleChange(e)}
                                                            />
                                                            {
                                                                formError.value && <p className="text-danger float-right mr-1">Value is required</p>
                                                            }
                                                        </div>
                                                    </div>

                                                    <div className='col-lg-3'>
                                                        <div className="form-group">
                                                            <label htmlFor="Weight">Weight<span className="text-danger">*</span></label>
                                                            <input
                                                                id="Weight"
                                                                className={`form-control ${formError.weight ? 'is-invalid' : ''}`}
                                                                type="text"
                                                                name="weight"
                                                                placeholder="eg. 250 grams"
                                                                value={formData.weight}
                                                                onChange={(e) => handleChange(e)}
                                                            />
                                                            {
                                                                formError.weight && <p className="text-danger float-right mr-1">Weigth is required</p>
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
                                                                placeholder="eg. Policy No: INS-12345678"
                                                                value={formData.insuranceDetail}
                                                                onChange={(e) => handleChange(e)}
                                                            />
                                                            {
                                                                formError.insuranceDetail && <p className="text-danger float-right mr-1">Shipped to location in required</p>
                                                            }
                                                        </div>
                                                    </div>

                                                    <div className="col-lg-3">
                                                        <div className="form-group">
                                                            <label htmlFor="productDescription">
                                                                Product Description<span className="text-danger">*</span>
                                                            </label>
                                                            <input
                                                                id="Insurance Details"
                                                                className={`form-control ${formError.productDescription ? 'is-invalid' : ''}`}
                                                                type="text"
                                                                name="productDescription"
                                                                placeholder="eg. Describe the product features and usage"
                                                                value={formData.productDescription}
                                                                onChange={(e) => handleChange(e)}
                                                            />
                                                            {
                                                                formError.productDescription && <p className="text-danger float-right mr-1">Product description is required</p>
                                                            }
                                                        </div>
                                                    </div>

                                                    {/* 
                                                    <div className='col-lg-12'>
                                                        <h3 className='nameheadnew'><i className="fa-solid fa-cube newflat"></i>Shipping Acknowledgment (For client use)</h3>
                                                    </div>

                                                    <div className='col-lg-6'>
                                                        <div className="form-group">
                                                            <label htmlFor="Delivery By">Delivery By<span className="text-danger">*</span></label>
                                                            <input
                                                                id="Delivery By"
                                                                className={`form-control ${formError.delhiveryBy ? 'is-invalid' : ''}`}
                                                                type="text"
                                                                name="delhiveryBy"
                                                                placeholder="eg. John Doe"
                                                                value={formData.delhiveryBy}
                                                                onChange={(e) => handleChange(e)}
                                                            />
                                                            {
                                                                formError.delhiveryBy && <p className="text-danger float-right mr-1">Delhivery by is required</p>
                                                            }
                                                        </div>
                                                    </div>

                                                    <div className='col-lg-6'>
                                                        <div className="form-group">
                                                            <label htmlFor="Date">Date<span className="text-danger">*</span></label>
                                                            <input
                                                                id="Date"
                                                                className={`form-control ${formError.delhiveryDate ? 'is-invalid' : ''}`}
                                                                type="date"
                                                                min={formData.requisitionDate}
                                                                name="delhiveryDate"
                                                                value={formData.delhiveryDate}
                                                                onChange={(e) => handleChange(e)}
                                                            />
                                                            {
                                                                formError.delhiveryDate && <p className="text-danger float-right mr-1">Delhivery date is required</p>
                                                            }
                                                        </div>
                                                    </div>

                                                    <div className='col-lg-12'>
                                                        <h3 className='nameheadnew'><i className="fa-solid fa-cube newflat"></i>Received By</h3>
                                                    </div>

                                                    <div className='col-lg-6'>
                                                        <div className="form-group">
                                                            <label htmlFor="Name">Name<span className="text-danger">*</span></label>
                                                            <input
                                                                id="Name"
                                                                className={`form-control ${formError.receiverName ? 'is-invalid' : ''}`}
                                                                name="receiverName"
                                                                type="text"
                                                                placeholder="eg. John Doe"
                                                                value={formData.receiverName}
                                                                onChange={(e) => handleChange(e)}
                                                            />
                                                            {
                                                                formError.receiverName && <p className="text-danger float-right mr-1">Receiver name is required</p>
                                                            }
                                                        </div>
                                                    </div>

                                                    <div className='col-lg-6'>
                                                        <div className="form-group">
                                                            <label htmlFor="Date">Date<span className="text-danger">*</span></label>
                                                            <input
                                                                id="Date"
                                                                className={`form-control ${formError.receivedDate ? 'is-invalid' : ''}`}
                                                                min={formData.delhiveryDate}
                                                                name="receivedDate"
                                                                type="date"
                                                                value={formData.receivedDate}
                                                                onChange={(e) => handleChange(e)}
                                                            />
                                                            {
                                                                formError.receivedDate && <p className="text-danger float-right mr-1">Receiving date is required</p>
                                                            }
                                                        </div>
                                                    </div> */}

                                                    < div className="col-lg-6" >
                                                        <h3 className='nameheadnew'><i className="fa-solid fa-cube newflat"></i>Shipping Acknowledgment (For client use)</h3>

                                                        <div className="form-group">
                                                            <label htmlFor="Delivery By">Delivery By<span className="text-danger">*</span></label>
                                                            <input
                                                                id="Delivery By"
                                                                className={`form-control ${formError.delhiveryBy ? 'is-invalid' : ''}`}
                                                                type="text"
                                                                name="delhiveryBy"
                                                                placeholder="eg. John Doe"
                                                                value={formData.delhiveryBy}
                                                                onChange={(e) => handleChange(e)}
                                                            />
                                                            {
                                                                formError.delhiveryBy && <p className="text-danger float-right mr-1">Delhivery by is required</p>
                                                            }
                                                        </div>
                                                        <div className="form-group">
                                                            <label htmlFor="Date">Date<span className="text-danger">*</span></label>
                                                            <input
                                                                id="Date"
                                                                className={`form-control ${formError.delhiveryDate ? 'is-invalid' : ''}`}
                                                                type="date"
                                                                min={formData.requisitionDate}
                                                                name="delhiveryDate"
                                                                value={formData.delhiveryDate}
                                                                onChange={(e) => handleChange(e)}
                                                            />
                                                            {
                                                                formError.delhiveryDate && <p className="text-danger float-right mr-1">Delhivery date is required</p>
                                                            }
                                                        </div>
                                                    </div>
                                                    <div className="col-lg-6">
                                                        <h3 className='nameheadnew'><i className="fa-solid fa-cube newflat"></i>Received By</h3>
                                                        <div className="form-group">
                                                            <label htmlFor="Name">Name<span className="text-danger">*</span></label>
                                                            <input
                                                                id="Name"
                                                                className={`form-control ${formError.receiverName ? 'is-invalid' : ''}`}
                                                                name="receiverName"
                                                                type="text"
                                                                placeholder="eg. John Doe"
                                                                value={formData.receiverName}
                                                                onChange={(e) => handleChange(e)}
                                                            />
                                                            {
                                                                formError.receiverName && <p className="text-danger float-right mr-1">Receiver name is required</p>
                                                            }
                                                        </div>
                                                        <div className="form-group">
                                                            <label htmlFor="Date">Date<span className="text-danger">*</span></label>
                                                            <input
                                                                id="Date"
                                                                className={`form-control ${formError.receivedDate ? 'is-invalid' : ''}`}
                                                                min={formData.delhiveryDate}
                                                                name="receivedDate"
                                                                type="date"
                                                                value={formData.receivedDate}
                                                                onChange={(e) => handleChange(e)}
                                                            />
                                                            {
                                                                formError.receivedDate && <p className="text-danger float-right mr-1">Receiving date is required</p>
                                                            }
                                                        </div>
                                                    </div>
                                                    <div className='col-lg-12'>
                                                        <h3 className='nameheadnew'><i className="fa-solid fa-cube newflat"></i>Additional Details</h3>
                                                    </div>

                                                    <div className="col-lg-4">
                                                        <div className="form-group">
                                                            <label htmlFor="originCity">Origin City<span className="text-danger">*</span></label>
                                                            <input id="originCity" className={`form-control ${formError.originCity ? 'is-invalid' : ''}`}
                                                                name="originCity" type="text"
                                                                placeholder="eg. Kolkata"
                                                                value={formData.originCity}
                                                                onChange={(e) => handleChange(e)}
                                                            />
                                                            {
                                                                formError.originCity && <p className="text-danger float-right mr-1">Origin city is required</p>
                                                            }
                                                        </div>
                                                    </div>

                                                    <div className="col-lg-4">
                                                        <div className="form-group">
                                                            <label htmlFor="originHub">Origin Hub<span className="text-danger">*</span></label>
                                                            <input id="originHub" className={`form-control ${formError.originHub ? 'is-invalid' : ''}`}
                                                                name="originHub" type="text"
                                                                value={formData.originHub}
                                                                placeholder="eg. Kolkata"
                                                                onChange={(e) => handleChange(e)}
                                                            />
                                                            {
                                                                formError.originHub && <p className="text-danger float-right mr-1">Origin hub is required</p>
                                                            }
                                                        </div>
                                                    </div>

                                                    <div className="col-lg-4">
                                                        <div className="form-group">
                                                            <label htmlFor="destinationCity">Destination City<span className="text-danger">*</span></label>
                                                            <input id="destinationCity" type="text"
                                                                className={`form-control ${formError.destinationCity ? 'is-invalid' : ''}`}
                                                                name="destinationCity"
                                                                placeholder="eg. Kolkata"
                                                                value={formData.destinationCity}
                                                                onChange={(e) => handleChange(e)}
                                                            />
                                                            {
                                                                formError.destinationCity && <p className="text-danger float-right mr-1">Destination city is required</p>
                                                            }
                                                        </div>
                                                    </div>

                                                    <div className="col-lg-4">
                                                        <div className="form-group">
                                                            <label htmlFor="routeNo">Delivery Route No<span className="text-danger">*</span></label>
                                                            <select id="routeNo" className={`form-control form-control-lg ${formError.delhiveryRouteNo ? 'is-invalid' : ''}`}
                                                                name="delhiveryRouteNo"
                                                                value={formData.delhiveryRouteNo}
                                                                onChange={(e: any) => handleChange(e)}
                                                            >
                                                                <option value="">Select delivery route</option>
                                                                {
                                                                    route.map((item: any, index: number) => (
                                                                        <option key={index} value={item._id}>{item.routeNo}</option>
                                                                    ))
                                                                }
                                                            </select>
                                                            {
                                                                formError.delhiveryRouteNo && <p className="text-danger float-right mr-1">Delhivery route no. is required</p>
                                                            }
                                                        </div>
                                                    </div>

                                                    <div className="col-lg-4">
                                                        <div className="form-group">
                                                            <label htmlFor="snibService">S&IB Service<span className="text-danger">*</span></label>
                                                            <input id="snibService" type="text"
                                                                className={`form-control ${formError.snibService ? 'is-invalid' : ''}`}
                                                                name="snibService"
                                                                placeholder="eg. S&IB-air-service"
                                                                value={formData.snibService}
                                                                onChange={(e) => handleChange(e)}
                                                            />
                                                            {
                                                                formError.snibService && <p className="text-danger float-right mr-1">SNIB service is required</p>
                                                            }
                                                        </div>
                                                    </div>

                                                    <div className="col-lg-4">
                                                        <div className="form-group">
                                                            <label htmlFor="ewayBill">E-way Bill<span className="text-danger">*</span></label>
                                                            <input id="ewayBill" type="text"
                                                                className={`form-control ${formError.eWayBill ? 'is-invalid' : ''}`}
                                                                name="eWayBill"
                                                                value={formData.eWayBill}
                                                                placeholder="eg. AB1234567890123"
                                                                onChange={(e) => handleChange(e)}
                                                            />
                                                            {
                                                                formError.eWayBill && <p className="text-danger float-right mr-1">E-Way bill is required</p>
                                                            }
                                                        </div>
                                                    </div>

                                                    <div className="col-lg-4">
                                                        <div className="form-group">
                                                            <label htmlFor="totalValue">Total Value<span className="text-danger">*</span></label>
                                                            <input id="totalValue" type="number"
                                                                className={`form-control ${formError.totalValue ? 'is-invalid' : ''}`}
                                                                name="totalValue"
                                                                placeholder="eg. 1500.00"
                                                                value={formData.totalValue}
                                                                onChange={(e) => handleChange(e)}
                                                            />
                                                            {
                                                                formError.totalValue && <p className="text-danger float-right mr-1">Total value is required</p>
                                                            }
                                                        </div>
                                                    </div>

                                                    <div className="col-lg-4">
                                                        <div className="form-group">
                                                            <label htmlFor="insuredBy">Insured by<span className="text-danger">*</span></label>
                                                            <input id="insuredBy" type="text"
                                                                className={`form-control ${formError.insuredBy ? 'is-invalid' : ''}`}
                                                                name="insuredBy"
                                                                placeholder="eg. ABC Insurance Co."
                                                                value={formData.insuredBy}
                                                                onChange={(e) => handleChange(e)}
                                                            />
                                                            {
                                                                formError.insuredBy && <p className="text-danger float-right mr-1">Insured by is required</p>
                                                            }
                                                        </div>
                                                    </div>

                                                    <div className="col-lg-4">
                                                        <div className="form-group">
                                                            <label htmlFor="liabilityType">Liability Type<span className="text-danger">*</span></label>
                                                            <input id="liabilityType" type="text"
                                                                className={`form-control ${formError.liabilityType ? 'is-invalid' : ''}`}
                                                                name="liabilityType"
                                                                value={formData.liabilityType}
                                                                placeholder="eg. Third-Party Liability"
                                                                onChange={(e) => handleChange(e)}
                                                            />
                                                            {
                                                                formError.liabilityType && <p className="text-danger float-right mr-1">Liability type required</p>
                                                            }
                                                        </div>
                                                    </div>

                                                    <div className="col-lg-4">
                                                        <div className="form-group">
                                                            <label htmlFor="netWeight">Net Weight (gm)<span className="text-danger">*</span></label>
                                                            <input id="netWeight" type="number"
                                                                className={`form-control ${formError.netWeight ? 'is-invalid' : ''}`}
                                                                name="netWeight"
                                                                placeholder="eg. 500  "
                                                                value={formData.netWeight}
                                                                onChange={(e) => handleChange(e)}
                                                            />
                                                            {
                                                                formError.netWeight && <p className="text-danger float-right mr-1">Net weight is required</p>
                                                            }
                                                        </div>
                                                    </div>

                                                    <div className="col-lg-4">
                                                        <div className="form-group">
                                                            <label htmlFor="grossWeight">Cust Gross Weight (gm)<span className="text-danger">*</span></label>
                                                            <input id="grossWeight" type="number"
                                                                className={`form-control ${formError.custGrossWeight ? 'is-invalid' : ''}`}
                                                                name="custGrossWeight"
                                                                placeholder="eg. 500  "
                                                                value={formData.custGrossWeight}
                                                                onChange={(e) => handleChange(e)}
                                                            />
                                                            {
                                                                formError.custGrossWeight && <p className="text-danger float-right mr-1">Cust gross weight is required</p>
                                                            }
                                                        </div>
                                                    </div>

                                                    <div className="col-lg-4">
                                                        <div className="form-group">
                                                            <label htmlFor="packages">No. of Packages<span className="text-danger">*</span></label>
                                                            <input id="packages" type="number"
                                                                className={`form-control ${formError.noOfPackages ? 'is-invalid' : ''}`}
                                                                name="noOfPackages"
                                                                value={formData.noOfPackages}
                                                                placeholder="eg. 3"
                                                                onChange={(e) => handleChange(e)}
                                                            />
                                                            {
                                                                formError.noOfPackages && <p className="text-danger float-right mr-1">Number of packages is required</p>
                                                            }
                                                        </div>
                                                    </div>

                                                    <div className="col-lg-6">
                                                        <div className="form-group">
                                                            <label htmlFor="othersType">Others Info<span className="text-danger">* </span>
                                                                (Max: 250 Characters)</label>
                                                            <input id="othersType" type="text"
                                                                className={`form-control ${formError.othersInfo ? 'is-invalid' : ''}`}
                                                                name="othersInfo"
                                                                placeholder="eg. other information "
                                                                value={formData.othersInfo}
                                                                onChange={(e) => handleChange(e)}
                                                            />
                                                            {
                                                                formError.othersInfo && <p className="text-danger float-right mr-1">Others info is required</p>
                                                            }
                                                        </div>
                                                    </div>

                                                    <div className="col-lg-6">
                                                        <div className="form-group">
                                                            <label htmlFor="additionalInfo">Additional Information<span className="text-danger">*</span> (Max: 250 Characters)</label>
                                                            <input id="additionalInfo" type="text"
                                                                className={`form-control ${formError.additionalInfo ? 'is-invalid' : ''}`}
                                                                name="additionalInfo"
                                                                placeholder="eg. additional information "
                                                                value={formData.additionalInfo}
                                                                onChange={(e) => handleChange(e)}
                                                            />
                                                            {
                                                                formError.additionalInfo && <p className="text-danger float-right mr-1">Additional info is required</p>
                                                            }
                                                        </div>
                                                    </div>
                                                </div>
                                                <button className="btn btn-primary newbutton" type="submit">Submit</button>
                                            </fieldset>
                                        </form>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </>
            }


            <Dialog header='Update Delivery partner' visible={visible} onHide={() => { if (!visible) return; setVisible(false); }}
                style={{ width: '80vw', height: 'auto' }} breakpoints={{ '960px': '75vw', '641px': '100vw' }} position='top' draggable={true}>
                <hr />
                <div className="container">
                    <div className="flex flex-column gap-3" style={{ height: '50vh' }}>
                        {
                            routeList.map((item: any, index: number) => (
                                <div className="row border rounded pt-3 px-2 mb-3 shadow" key={index}>
                                    <div className="col-lg-4">
                                        <div className="form-group">
                                            <label htmlFor="routeNo">Delivery Partner<span className="text-danger">*</span></label>
                                            <select id="routeNo" className={`form-control form-control-lg ${item.deliveryPartner ? 'is-invalid' : ''}`}
                                                name="deliveryPartner"
                                                value={item.deliveryPartner}
                                                onChange={(e: any) => handleChangeRoute(e, index)}
                                            >
                                                <option value="">Select delivery partner</option>
                                                {
                                                    employees.filter((item: any) => item.userType === "deliverypartner").map((item: any) => (<option value={item._id}>{item.name}</option>))
                                                }
                                            </select>
                                            {/* {
                                            formError.delhiveryRouteNo && <p className="text-danger float-right mr-1">Delhivery route no. is required</p>
                                        } */}
                                        </div>
                                    </div>

                                    <div className="col-lg-4">
                                        <div className="form-group">
                                            <label htmlFor="grossWeight">Pickup From<span className="text-danger">*</span></label>
                                            <select id="Origin Form" className={`form-control form-control-lg ${item.pickupFrom ? 'is-invalid' : ''}`}
                                                name="pickupFrom"
                                                value={item.pickupFrom}
                                                onChange={(e) => handleChangeRoute(e, index)}
                                            >
                                                <option value="">Select pickup location</option>
                                                {
                                                    location.map((item: any, index: number) => (
                                                        <option key={index} value={item._id}>{item.name}</option>
                                                    ))
                                                }
                                            </select>
                                        </div>
                                    </div>

                                    <div className="col-lg-4">
                                        <div className="form-group">
                                            <label htmlFor="grossWeight">Drop Out At<span className="text-danger">*</span></label>
                                            <select id="Origin Form" className={`form-control form-control-lg ${item.dropOutAt ? 'is-invalid' : ''}`}
                                                name="dropOutAt"
                                                value={item.dropOutAt}
                                                onChange={(e) => handleChangeRoute(e, index)}
                                            >
                                                <option value="">Select pickup location</option>
                                                {
                                                    location.map((item: any, index: number) => (
                                                        <option key={index} value={item._id}>{item.name}</option>
                                                    ))
                                                }
                                            </select>
                                        </div>
                                    </div>

                                    <div className="col-lg-3">
                                        <div className="form-group">
                                            <label htmlFor="grossWeight">Pickup Date<span className="text-danger">*</span></label>
                                            <input id="grossWeight" type="date"
                                                className={`form-control ${item.pickupDate ? 'is-invalid' : ''}`}
                                                name="pickupDate"
                                                min={formData.requisitionDate}
                                                value={item.pickupDate}
                                                onChange={(e) => handleChangeRoute(e, index)}
                                            />
                                            {/* {
                                            formError.custGrossWeight && <p className="text-danger float-right mr-1">Cust gross weight is required</p>
                                        } */}
                                        </div>
                                    </div>

                                    <div className="col-lg-3">
                                        <div className="form-group">
                                            <label htmlFor="grossWeight">Drop Out Date<span className="text-danger">*</span></label>
                                            <input id="grossWeight" type="date"
                                                className={`form-control ${item.dropOutDate ? 'is-invalid' : ''}`}
                                                min={item.pickupDate}
                                                max={formData.receivedDate}
                                                name="dropOutDate"
                                                value={item.dropOutDate}
                                                onChange={(e) => handleChangeRoute(e, index)}
                                                readOnly={!item.pickupDate || item.pickupDate === ""}
                                            />
                                            {/* {
                                            formError.custGrossWeight && <p className="text-danger float-right mr-1">Cust gross weight is required</p>
                                        } */}
                                        </div>
                                    </div>
                                    <div className="col-lg-3 mt-4">
                                        <div className="form-group">
                                            <button className="btn btn-danger" onClick={() => removeRoute(index)}>Remove</button>
                                        </div>
                                    </div>
                                </div>
                            ))
                        }

                        <div className="float-right py-4">
                            <button className="btn btn-info mx-2" onClick={addRoute}>Add</button>
                            <button className="btn btn-success mx-2" onClick={saveRequisitionHandle}>Confirm & Save</button>
                        </div>
                    </div>
                </div>
            </Dialog>
        </>
    )
}

export default CreateRequisition