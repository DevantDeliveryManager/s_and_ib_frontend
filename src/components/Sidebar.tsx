import { NavLink } from "react-router";
import usePermissionCheck from "../hooks/usePermissionCheck";

const Sidebar = () => {

    const checkPermission = usePermissionCheck();

    return (
        <>
            <nav className="sidebar sidebar-offcanvas" id="sidebar">
                <ul className="nav">
                    <li className="nav-item nav-profile">
                        <div className="nav-link">
                            <div className="profile-image">
                                <img src="./assets/images/logo.png" alt="image" />
                            </div>
                            <div className="profile-name">
                                <p className="name">Welcome Admin</p>
                                <p className="designation">Super Admin</p>
                            </div>
                        </div>
                    </li>

                    {
                        checkPermission('dashboard_menu') ? (
                            <NavLink className={({ isActive }) => isActive ? "nav-item active" : "nav-item"} to={"/"}>
                                <span className="nav-link">
                                    <i className="fa fa-home menu-icon" />
                                    <span className="menu-title">Dashboard</span>
                                </span>
                            </NavLink>
                        ) : null
                    }

                    {
                        checkPermission('maser_menu') ? (
                            <li className="nav-item">
                                <a
                                    className="nav-link"
                                    data-toggle="collapse"
                                    href="#page-layouts-master"
                                    aria-expanded="false"
                                    aria-controls="page-layouts-master"
                                >
                                    <i className="fa-solid fa-layer-group menu-icon" />
                                    <span className="menu-title">Master</span>
                                    <i className="menu-arrow" />
                                </a>
                                <div className="collapse" id="page-layouts-master">
                                    <ul className="nav flex-column sub-menu">
                                        <li className="nav-item d-none d-lg-block">
                                            {
                                                checkPermission('dashboard_menu') ? (
                                                    <NavLink to={'/vendor'} className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
                                                        <i className="fa-solid fa-truck-field sub-menu-icon" />
                                                        Vendor
                                                    </NavLink>
                                                ) : null
                                            }

                                        </li>
                                        <li className="nav-item d-none d-lg-block">
                                            {
                                                checkPermission('dashboard_menu') ? (
                                                    <NavLink to={'/cuttingAndEdgingVendor'} className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
                                                        <i className="fa-solid fa-truck-field sub-menu-icon" />
                                                        Dol Chol Vendor
                                                    </NavLink>
                                                ) : null
                                            }
                                        </li>

                                        <li className="nav-item d-none d-lg-block">
                                            {
                                                checkPermission('dashboard_menu') ? (
                                                    <NavLink to={'/polishingVendor'} className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
                                                        <i className="fa-solid fa-gem sub-menu-icon" />
                                                        Polishing Vendor
                                                    </NavLink>
                                                ) : null
                                            }
                                        </li>
                                        <li className="nav-item d-none d-lg-block">
                                            {
                                                checkPermission('dashboard_menu') ? (
                                                    <NavLink to={'/productCategory'} className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
                                                        <i className="fa-solid fa-layer-group sub-menu-icon" />
                                                        Product Category
                                                    </NavLink>
                                                ) : null
                                            }
                                        </li>
                                        <li className="nav-item d-none d-lg-block">
                                            {
                                                checkPermission('dashboard_menu') ? (
                                                    <NavLink to={'/subproductCategory'} className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
                                                        <i className="fa-solid fa-layer-group sub-menu-icon" />
                                                        Product Sub Category
                                                    </NavLink>
                                                ) : null
                                            }
                                        </li>
                                        <li className="nav-item d-none d-lg-block">

                                            {
                                                checkPermission('dashboard_menu') ? (
                                                    <NavLink to={'/couponCode'} className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
                                                        <i className="fa-solid fa-ticket sub-menu-icon" />
                                                        Coupon Code
                                                    </NavLink>
                                                ) : null
                                            }
                                        </li>
                                        {/* <li className="nav-item d-none d-lg-block">
                                            <NavLink to={'/storeWarehouse'} className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
                                                <i className="fa-solid fa-warehouse sub-menu-icon" />
                                                Store Warehouse
                                            </NavLink>
                                        </li> */}
                                    </ul>
                                </div>
                            </li>

                        ) : null
                    }
                    {
                        checkPermission('product_management_menu') ? (
                            // <li className="nav-item">
                            //     <a
                            //         className="nav-link"
                            //         data-toggle="collapse"
                            //         href="#product"
                            //         aria-expanded="false"
                            //         aria-controls="product"
                            //     >
                            //         <i className="fa-solid fa-boxes-stacked menu-icon" />
                            //         <span className="menu-title">Product Management</span>
                            //         <i className="menu-arrow" />
                            //     </a>
                            //     <div className="collapse" id="product">
                            //         <ul className="nav flex-column sub-menu">
                            //             <li className="nav-item d-none d-lg-block">
                            //                 <NavLink to={'/product'} className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
                            //                     <i className="fa-solid fa-box sub-menu-icon" />
                            //                     Product
                            //                 </NavLink>
                            //             </li>
                            //         </ul>
                            //     </div>
                            // </li>

                            <NavLink className={({ isActive }) => isActive ? "nav-item active" : "nav-item"} to={"/product"}>
                                <span className="nav-link">
                                    <i className="fa-solid fa-box menu-icon" />
                                    <span className="menu-title">Product Management</span>
                                </span>
                            </NavLink>
                        ) : null
                    }

                    {/* <NavLink to={'couponCode'} className={({ isActive }) => isActive ? "nav-item active" : "nav-item"}>
                        <span className="nav-link">
                            <i className="fa fa-puzzle-piece menu-icon" />
                            <span className="menu-title">Coupon Code</span>
                        </span>
                    </NavLink>
                    <NavLink to={'productCategory'} className={({ isActive }) => isActive ? "nav-item active" : "nav-item"}>
                        <span className="nav-link">
                            <i className="fa fa-puzzle-piece menu-icon" />
                            <span className="menu-title">Product Category</span>
                        </span>
                    </NavLink>
                    <NavLink to={'product'} className={({ isActive }) => isActive ? "nav-item active" : "nav-item"}>
                        <span className="nav-link">
                            <i className="fa fa-puzzle-piece menu-icon" />
                            <span className="menu-title">Product</span>
                        </span>
                    </NavLink> */}


                    {
                        checkPermission('Inventory_management_menu') ? (
                            <li className="nav-item">
                                <a
                                    className="nav-link"
                                    data-toggle="collapse"
                                    href="#inventory"
                                    aria-expanded="false"
                                    aria-controls="inventory"
                                >
                                    <i className="fa-solid fa-warehouse menu-icon" />
                                    <span className="menu-title">Inventory Management</span>
                                    <i className="menu-arrow" />
                                </a>
                                <div className="collapse" id="inventory">
                                    <ul className="nav flex-column sub-menu">
                                        <li className="nav-item d-none d-lg-block">
                                            {
                                                checkPermission('direct_purchase') ? (
                                                    <NavLink to={'/directpurchase'} className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
                                                        <i className="fa-solid fa-truck-field sub-menu-icon" />
                                                        Direct Purchase
                                                    </NavLink>
                                                ) : null
                                            }
                                        </li>
                                        <li className="nav-item d-none d-lg-block">
                                            {
                                                checkPermission('vendor_proposal') ? (
                                                    <NavLink to={'/vendorProposal'} className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
                                                        <i className="fa-solid fa-truck-field sub-menu-icon" />
                                                        Vendor Proposal
                                                    </NavLink>
                                                ) : null
                                            }
                                        </li>

                                        <li className="nav-item d-none d-lg-block">
                                            {
                                                checkPermission('send_cutting_edging') ? (
                                                    <NavLink to={'/sendCuttingEdging'} className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
                                                        <i className="fa-solid fa-gem sub-menu-icon" />
                                                        Sent for Dol Chol
                                                    </NavLink>
                                                ) : null
                                            }
                                        </li>
                                        <li className="nav-item d-none d-lg-block">
                                            {
                                                checkPermission('send_polishing') ? (
                                                    <NavLink to={'/sendPolishing'} className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
                                                        <i className="fa-solid fa-gem sub-menu-icon" />
                                                        Sent for Polishing
                                                    </NavLink>
                                                ) : null
                                            }
                                        </li>
                                        <li className="nav-item d-none d-lg-block">
                                            {
                                                checkPermission('return_vendor_proposal') ? (
                                                    <NavLink to={'/returnVendorProposal'} className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
                                                        <i className="fa-solid fa-truck-field sub-menu-icon" />
                                                        Return Vendor Proposal
                                                    </NavLink>
                                                ) : null
                                            }
                                        </li>
                                    </ul>
                                </div>
                            </li>
                        ) : null
                    }
                    {/* <NavLink to={'vendorProposal'} className={({ isActive }) => isActive ? "nav-item active" : "nav-item"}>
                        <span className="nav-link">
                            <i className="fa fa-puzzle-piece menu-icon" />
                            <span className="menu-title">Vendor Proposal</span>
                        </span>
                    </NavLink>
                    <NavLink to={'returnVendorProposal'} className={({ isActive }) => isActive ? "nav-item active" : "nav-item"}>
                        <span className="nav-link">
                            <i className="fa fa-puzzle-piece menu-icon" />
                            <span className="menu-title">Return Vendor Proposal</span>
                        </span>
                    </NavLink>
                    <NavLink to={'sendPolishing'} className={({ isActive }) => isActive ? "nav-item active" : "nav-item"}>
                        <span className="nav-link">
                            <i className="fa fa-puzzle-piece menu-icon" />
                            <span className="menu-title">Send For Polishing</span>
                        </span>
                    </NavLink> */}

                    {
                        checkPermission('hr_management') ? (
                            <li className="nav-item">
                                <a
                                    className="nav-link"
                                    data-toggle="collapse"
                                    href="#hr"
                                    aria-expanded="false"
                                    aria-controls="hr"
                                >
                                    <i className="fa fa-user-tie menu-icon" />
                                    <span className="menu-title">HR Management</span>
                                    <i className="menu-arrow" />
                                </a>
                                <div className="collapse" id="hr">
                                    <ul className="nav flex-column sub-menu">
                                        <li className="nav-item d-none d-lg-block">
                                            {
                                                checkPermission('designation') ? (

                                                    <NavLink to={'/designation'} className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
                                                        <i className="fa-solid fa-briefcase sub-menu-icon" />
                                                        Designation
                                                    </NavLink>
                                                ) : null
                                            }
                                        </li>
                                        <li className="nav-item d-none d-lg-block">
                                            {
                                                checkPermission('employees_payroll_head') ? (
                                                    <NavLink to={'/employeespayrollhead'} className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
                                                        <i className="fa-solid fa-briefcase sub-menu-icon" />
                                                        PayRoll Head
                                                    </NavLink>
                                                ) : null
                                            }
                                        </li>

                                        <li className="nav-item d-none d-lg-block">
                                            {
                                                checkPermission('attendace') ? (
                                                    <NavLink to={'/attendace'} className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
                                                        <i className="fa fa-puzzle-piece sub-menu-icon" />
                                                        Attendance
                                                    </NavLink>

                                                ) : null
                                            }
                                        </li>
                                        <li className="nav-item d-none d-lg-block">
                                            {
                                                checkPermission('employee') ? (
                                                    <NavLink to={'/employee'} className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
                                                        <i className="fa fa-puzzle-piece sub-menu-icon" />
                                                        Employee
                                                    </NavLink>
                                                ) : null
                                            }
                                        </li>
                                        <li className="nav-item d-none d-lg-block">
                                            {
                                                checkPermission('employee_payroll_list') ? (
                                                    <NavLink to={'/employeePayrollList'} className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
                                                        <i className="fa fa-puzzle-piece sub-menu-icon" />
                                                        Employee Payroll
                                                    </NavLink>
                                                ) : null
                                            }
                                        </li>
                                    </ul>
                                </div>
                            </li>

                        ) : null
                    }
                    {
                        checkPermission('customer_management') ? (
                            <li className="nav-item">
                                <a
                                    className="nav-link"
                                    data-toggle="collapse"
                                    href="#customer"
                                    aria-expanded="false"
                                    aria-controls="customer"
                                >
                                    <i className="fa fa-users menu-icon" />
                                    <span className="menu-title">Customer Management</span>
                                    <i className="menu-arrow" />
                                </a>
                                <div className="collapse" id="customer">
                                    <ul className="nav flex-column sub-menu">
                                        <li className="nav-item d-none d-lg-block">
                                            {
                                                checkPermission('wholesale_customer') ? (
                                                    <NavLink to={'/wholesaleCustomer'} className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
                                                        <i className="fa fa-store sub-menu-icon" />
                                                        Wholesale Customer
                                                    </NavLink>
                                                ) : null
                                            }
                                        </li>
                                        <li className="nav-item d-none d-lg-block">
                                            {
                                                checkPermission('retail_customer') ? (
                                                    <NavLink to={'/retailCustomer'} className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
                                                        <i className="fa fa-shopping-bag sub-menu-icon" />
                                                        Retail Customer
                                                    </NavLink>
                                                ) : null
                                            }
                                        </li>
                                        <li className="nav-item d-none d-lg-block">
                                            {
                                                checkPermission('wallettransactions') ? (
                                                    <NavLink to={'/wallettransactions'} className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
                                                        <i className="fa fa-shopping-bag sub-menu-icon" />
                                                        Wallet Transactions
                                                    </NavLink>
                                                ) : null
                                            }
                                        </li>
                                    </ul>
                                </div>
                            </li>
                        ) : null
                    }
                    {
                        checkPermission('pos_menu') ? (
                            <NavLink to={'pos'} className={({ isActive }) => isActive ? "nav-item active" : "nav-item"} target="_blank">
                                <span className="nav-link">
                                    <i className="fa fa-shopping-cart menu-icon" />
                                    <span className="menu-title">POS</span>
                                </span>
                            </NavLink>
                        ) : null
                    }

                    {
                        checkPermission('order_management') ? (
                            <li className="nav-item">
                                <a
                                    className="nav-link"
                                    data-toggle="collapse"
                                    href="#order"
                                    aria-expanded="false"
                                    aria-controls="order"
                                >
                                    <i className="fa fa-user-tie menu-icon" />
                                    <span className="menu-title">Sales Management</span>
                                    <i className="menu-arrow" />
                                </a>
                                <div className="collapse" id="order">
                                    <ul className="nav flex-column sub-menu">
                                        <li className="nav-item d-none d-lg-block">
                                            {
                                                checkPermission('order_return_replace') ? (
                                                    <NavLink to={'/orderReturnReplace'} className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
                                                        <i className="fa fa-puzzle-piece sub-menu-icon" />
                                                        Sales Return & Replace
                                                    </NavLink>
                                                ) : null
                                            }
                                        </li>
                                        <li className="nav-item d-none d-lg-block">
                                            {
                                                checkPermission('retail_orders') ? (
                                                    <NavLink to={'/retailOrders'} className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
                                                        <i className="fa fa-puzzle-piece sub-menu-icon" />
                                                        Retail Sales
                                                    </NavLink>
                                                ) : null
                                            }
                                        </li>
                                        <li className="nav-item d-none d-lg-block">
                                            {
                                                checkPermission('wholesale_orders') ? (
                                                    <NavLink to={'/wholesaleOrders'} className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
                                                        <i className="fa fa-puzzle-piece sub-menu-icon" />
                                                        Wholesale Sales
                                                    </NavLink>
                                                ) : null
                                            }
                                        </li>
                                        <li className="nav-item d-none d-lg-block">
                                            {
                                                checkPermission('send_for_re_polishing') ? (
                                                    <NavLink to={'/sendForRePolishing'} className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
                                                        <i className="fa-solid fa-gem sub-menu-icon" />
                                                        Sent for Repolishing
                                                    </NavLink>
                                                ) : null
                                            }
                                        </li>
                                    </ul>
                                </div>
                            </li>

                        ) : null
                    }

                   {
                        checkPermission('report_menu') ? (
                            <li className="nav-item">
                                <a
                                    className="nav-link"
                                    data-toggle="collapse"
                                    href="#report"
                                    aria-expanded="false"
                                    aria-controls="report"
                                >
                                    <i className="fa-solid fa-chart-line menu-icon" />
                                    <span className="menu-title">Reports</span>
                                    <i className="menu-arrow" />
                                </a>
                                <div className="collapse" id="report">
                                    <ul className="nav flex-column sub-menu">
                                        <li className="nav-item d-none d-lg-block">
                                            {
                                                checkPermission('low_stock') ? (
                                                    <NavLink to={'/lowStock'} className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
                                                        <i className="fa-solid fa-boxes-stacked sub-menu-icon" />
                                                        Low Stock Report
                                                    </NavLink>
                                                ) : null
                                            }
                                        </li>
                                        <li className="nav-item d-none d-lg-block">
                                            {
                                                checkPermission('stock') ? (
                                                    <NavLink to={'/stock'} className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
                                                        <i className="fa-solid fa-boxes-stacked sub-menu-icon" />
                                                        Stock Report
                                                    </NavLink>
                                                ) : null
                                            }
                                        </li>
                                        <li className="nav-item d-none d-lg-block">
                                            {
                                                checkPermission('orders_report') ? (
                                                    <NavLink to={'/ordersReport'} className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
                                                        <i className="fa-solid fa-boxes-stacked sub-menu-icon" />
                                                        Sales Report
                                                    </NavLink>
                                                ) : null
                                            }
                                        </li>
                                        <li className="nav-item d-none d-lg-block">
                                            {
                                                checkPermission('employee_wise_orders_report') ? (
                                                    <NavLink to={'/EmployeeWiseOrdersReport'} className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
                                                        <i className="fa-solid fa-boxes-stacked sub-menu-icon" />
                                                        Employee Wise Sales
                                                    </NavLink>
                                                ) : null
                                            }
                                        </li>

                                        <li className="nav-item d-none d-lg-block">
                                            {
                                                checkPermission('transaction_report') ? (
                                                    <NavLink to={'/transactionReport'} className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
                                                        <i className="fa-solid fa-boxes-stacked sub-menu-icon" />
                                                        Transactions Report
                                                    </NavLink>
                                                ) : null
                                            }
                                        </li>
                                        <li className="nav-item d-none d-lg-block">
                                            {
                                                checkPermission('attendance_report') ? (
                                                    <NavLink to={'/attendanceReport'} className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
                                                        <i className="fa-solid fa-boxes-stacked sub-menu-icon" />
                                                        Attendance Report
                                                    </NavLink>
                                                ) : null
                                            }
                                        </li>
                                    </ul>
                                </div>
                            </li>
                        ) : null
                    }

                    {
                        checkPermission('website_management') ? (

                            <li className="nav-item">
                                <a
                                    className="nav-link"
                                    data-toggle="collapse"
                                    href="#web"
                                    aria-expanded="false"
                                    aria-controls="web"
                                >
                                    <i className="fab fa-trello menu-icon" />
                                    <span className="menu-title">Website Management</span>
                                    <i className="menu-arrow" />
                                </a>
                                <div className="collapse" id="web">
                                    <ul className="nav flex-column sub-menu">
                                        <li className="nav-item d-none d-lg-block">
                                            {
                                                checkPermission('enquire') ? (
                                                    <NavLink to={'/enquire'} className={({ isActive }) => isActive ? "nav-link active" : "nav-link"} >
                                                        <i className="fa fa-puzzle-piece sub-menu-icon" />
                                                        Enquire
                                                    </NavLink>
                                                ) : null
                                            }
                                        </li>
                                        <li className="nav-item">
                                            {
                                                checkPermission('blog') ? (
                                                    <NavLink to={'/blog'} className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
                                                        <i className="fa fa-puzzle-piece sub-menu-icon" />
                                                        Blog
                                                    </NavLink>
                                                ) : null
                                            }
                                        </li>
                                    </ul>
                                </div>
                            </li>
                        ) : null
                    }
                    {
                        checkPermission('system_settings_menu') ? (
                            <li className="nav-item">

                                <a
                                    className="nav-link"
                                    data-toggle="collapse"
                                    href="#access"
                                    aria-expanded="false"
                                    aria-controls="access"
                                >
                                    <i className="fa-solid fa-gears menu-icon" />
                                    <span className="menu-title">System Settings</span>
                                    <i className="menu-arrow" />
                                </a>
                                <div className="collapse" id="access">
                                    <ul className="nav flex-column sub-menu">
                                        <li className="nav-item d-none d-lg-block">
                                            {
                                                checkPermission('settings') ? (
                                                    <NavLink to={'/settings'} className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
                                                        <i className="fa-solid fa-sliders sub-menu-icon" />
                                                        Settings
                                                    </NavLink>
                                                ) : null
                                            }
                                        </li>
                                        <li className="nav-item d-none d-lg-block">
                                            {
                                                checkPermission('assign_role_and_permission') ? (
                                                    <NavLink to={'/assignRoleAndPermission'} className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
                                                        <i className="fa-solid fa-user-shield sub-menu-icon" />
                                                        Assign Role & Permission
                                                    </NavLink>
                                                ) : null
                                            }
                                        </li>
                                        <li className="nav-item d-none d-lg-block">
                                            {
                                                checkPermission('role') ? (
                                                    <NavLink to={'/role'} className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
                                                        <i className="fa-solid fa-user-shield sub-menu-icon" />
                                                        Role
                                                    </NavLink>
                                                ) : null
                                            }
                                        </li>
                                        <li className="nav-item">
                                            {
                                                checkPermission('permission') ? (
                                                    <NavLink to={'/permission'} className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
                                                        <i className="fa-solid fa-lock sub-menu-icon" />
                                                        Permission
                                                    </NavLink>
                                                ) : null
                                            }
                                        </li>
                                    </ul>
                                </div>
                            </li>
                        ) : null
                    }
                </ul>
            </nav >
        </>
    )
}

export default Sidebar