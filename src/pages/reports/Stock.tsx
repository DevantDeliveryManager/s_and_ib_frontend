import { ConfirmDialog } from 'primereact/confirmdialog'
import { Toast } from 'primereact/toast'
import Loading from '../../components/Loading'
import { DataTable } from 'primereact/datatable'
import { Column } from 'primereact/column'
import { useEffect, useState } from 'react'
import { useToast } from '../../hooks/useToast'
import { getProductsStockApi } from '../../apis/product'
import useSearch from '../../hooks/useSearch'
import { NavLink } from 'react-router'


const Stock = () => {
    const [loading, setLoading] = useState(false);
    const [products, setProducts] = useState<any>([]);

    const { toast, show } = useToast();
    const { query, setQuery, filteredData } = useSearch(products, ["productDetails.name"]);

    const getProductHandle = async () => {
        try {
            setLoading(true);
            const request: any = await getProductsStockApi();
            const response = await request.json();
            if (request.status === 200) {
                setProducts(response.getData);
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
                            Current Stock
                        </h3>
                        <nav aria-label="breadcrumb">
                            <ol className="breadcrumb">
                                <li className="breadcrumb-item"><a href="#">Dashboard</a></li>
                                <li className="breadcrumb-item active" aria-current="page">Current Product Stock</li>
                            </ol>
                        </nav>
                    </div>
                    <div className="row">
                        <div className="col-12 grid-margin stretch-card">
                            <div className="card">
                                <div className="card-body">
                                    <h4 className="card-title">Current Product Stock</h4>
                                    <div className="col-md-4 mb-3" style={{ justifySelf: "center" }}>
                                        <input
                                            type="text"
                                            className="form-control form-control-sm"
                                            placeholder="Search by Product Name"
                                            value={query}
                                            onChange={(e) => setQuery(e.target.value)}
                                        />
                                    </div>
                                    <div className="col-md-12 grid-margin stretch-card">
                                        <div className="card">
                                            <div className="card-body">
                                                {/* <h4 className="card-title">Products</h4> */}
                                                <DataTable value={filteredData} paginator rows={25} rowsPerPageOptions={[25, 50, 100]} tableStyle={{ minWidth: '20rem' }}>
                                                    <Column header="Feature Image" style={{ width: '10%' }}
                                                        body={(rowData) => <><img src={rowData.productDetails.featureImage} style={{ width: 80, height: 80 }} /></>}
                                                    ></Column>

                                                    <Column header="Product Name" style={{ width: '30%' }} body={row => (<NavLink to={`/items/${row._id}`}>{row.productDetails.name}</NavLink>)}></Column>
                                                    {/* <Column field="productDetails.price" header="Product Price" style={{ width: '10%' }}></Column> */}

                                                    <Column field="instock" header="Instock & QC Pass" style={{ width: '10%' }}></Column>

                                                    <Column header="Sold & Replaced" style={{ width: '10%' }} body={(row: any) => (row.sold + row.replace)}></Column>

                                                    <Column field="received_from_vendor" header="Received from vendor" style={{ width: '10%' }}></Column>

                                                    <Column field="under_cuttingEdging" header="Under cuttingEdging" style={{ width: '10%' }}></Column>

                                                    <Column field="received_from_cuttingEdging" header="Received from cuttingEdging" style={{ width: '10%' }}></Column>

                                                    <Column field="under_polishing" header="Under polishing" style={{ width: '10%' }}></Column>

                                                    <Column field="received_from_polishing" header="Received from polishing" style={{ width: '10%' }}></Column>

                                                    <Column field="damage" header="Damage & Order Return & QC failed" style={{ width: '10%' }} body={(row: any) => (row.damage + row.order_return)}></Column>

                                                    <Column field="qualityCheckPending" header="QC pending" style={{ width: '10%' }}></Column>

                                                </DataTable>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </>
            }
        </>
    )
}
export default Stock