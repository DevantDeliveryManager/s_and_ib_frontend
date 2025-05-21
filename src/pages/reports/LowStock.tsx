import { useEffect, useState } from "react";
import { useToast } from "../../hooks/useToast";
import { ConfirmDialog } from "primereact/confirmdialog";
import { Toast } from "primereact/toast";
import { getProductsStockApi } from "../../apis/product";
import Loading from "../../components/Loading";


const LowStock = () => {
    const [loading, setLoading] = useState(false);
    const [products, setProducts] = useState<any>([]);

    const { toast, show } = useToast();

    const getProductHandle = async () => {
        try {
            setLoading(true);
            const request: any = await getProductsStockApi();
            const response = await request.json();
            if (request.status === 200) {
                setProducts(response.getData.filter((x: any) => x.instock <= 20));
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
        getProductHandle();
    }, [])

    return (
        <>
            <ConfirmDialog />
            <Toast ref={toast} />
            {
                loading ? <Loading /> : <>
                    <div className="page-header">
                        <h3 className="page-title">
                            Low Stock Products
                        </h3>
                        <nav aria-label="breadcrumb">
                            <ol className="breadcrumb">
                                <li className="breadcrumb-item"><a href="#">Dashboard</a></li>
                                <li className="breadcrumb-item active" aria-current="page">Low Stock Products</li>
                            </ol>
                        </nav>
                    </div>
                    <div className="row">

                        {
                            products.map((product: any,index: number) => (
                                <div className="col-md-3 grid-margin stretch-card"  key={index}>
                                    <div className="card text-center bg-red">
                                        <div className="card-body">
                                            <img
                                                src={product.productDetails.featureImage}
                                                className="img-lg rounded-lg mb-2"
                                                alt="profile image"
                                            />
                                            <h5>{product.productDetails.name}</h5>
                                            <button className="btn btn-secoundry btn-sm mt-3 mb-4"><b>Current Stock: {product.instock}</b></button>
                                            <div className="border-top pt-3">
                                                <div className="row">
                                                    <div className="col-6">
                                                        <h6>{product.qualityCheckPending}</h6>
                                                        <p>Under Quality Check</p>
                                                    </div>
                                                    <div className="col-6">
                                                        <h6>{product.under_polishing}</h6>
                                                        <p>Under Polishing</p>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))
                        }
                    </div>
                </>
            }
        </>
    )
}

export default LowStock