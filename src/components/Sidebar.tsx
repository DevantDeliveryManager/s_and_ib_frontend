import { NavLink } from "react-router";
import usePermissionCheck from "../hooks/usePermissionCheck";

const Sidebar = (props: any) => {

    const { user } = props;

    const checkPermission = usePermissionCheck();

    return (
        <>
            <nav className="sidebar sidebar-offcanvas" id="sidebar">
                <ul className="nav">
                    <li className="nav-item nav-profile">
                        <div className="nav-link">
                            {/* <div className="profile-image">
                               
                            </div> */}
                            <div className="profile-name">
                                <p className="name">Welcome Back!</p>
                                <p className="designation">{user?.name}</p>
                            </div>
                        </div>
                    </li>

                    <NavLink className={({ isActive }) => isActive ? "nav-item active" : "nav-item"} to={"/"}>
                        <span className="nav-link">
                            <i className="fa fa-home menu-icon" />
                            <span className="menu-title">Dashboard</span>
                        </span>
                    </NavLink>


                    {
                        checkPermission('master_entry') ? (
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
                                        {
                                            checkPermission('location') ? (
                                                <li className="nav-item d-none d-lg-block">
                                                    <NavLink className={({ isActive }) => isActive ? "nav-link active" : "nav-link"} to={"/location"}>
                                                        <i className="fa fa-home sub-menu-icon" /> Location
                                                    </NavLink>
                                                </li>
                                            ) : null
                                        }
                                        {
                                            checkPermission('admin') ? (
                                                <li className="nav-item d-none d-lg-block">
                                                    <NavLink to={'/admin'} className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
                                                        <i className="fa-solid fa-user-shield sub-menu-icon" /> Admin
                                                    </NavLink>
                                                </li>
                                            ) : null
                                        }
                                        {
                                            checkPermission('besic_user') ? (
                                                <li className="nav-item d-none d-lg-block">
                                                    <NavLink to={'/basicuser'}

                                                        className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
                                                        <i className="fa-solid fa-user-shield sub-menu-icon" /> Basic User
                                                    </NavLink>
                                                </li>
                                            ) : null
                                        }
                                        {
                                            checkPermission('delivery_partner') ? (
                                                <li className="nav-item d-none d-lg-block">
                                                    <NavLink to={'/deliverypatner'}

                                                        className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
                                                        <i className="fa-solid fa-user-shield sub-menu-icon" /> Delivery Partner
                                                    </NavLink>
                                                </li>
                                            ) : null
                                        }
                                        {
                                            checkPermission('delivery_route') ? (
                                                <li className="nav-item d-none d-lg-block">
                                                    <NavLink to={'/routeEntry'}
                                                        className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
                                                        <i className="fa-solid fa-user-shield sub-menu-icon" /> Delivery Route
                                                    </NavLink>
                                                </li>
                                            ) : null
                                        }
                                    </ul>
                                </div>
                            </li>
                        ) : null
                    }

                    {
                        checkPermission('requisition') ? (
                            <li className="nav-item">
                                <a
                                    className="nav-link"
                                    data-toggle="collapse"
                                    href="#requisition"
                                    aria-expanded="false"
                                    aria-controls="requisition"
                                >
                                    <i className="fa-solid fa-gears menu-icon" />
                                    <span className="menu-title">Requisition</span>
                                    <i className="menu-arrow" />
                                </a>
                                <div className="collapse" id="requisition">
                                    <ul className="nav flex-column sub-menu">
                                        {
                                            checkPermission('create_requisition') ? (
                                                <li className="nav-item d-none d-lg-block">
                                                    <NavLink to={'/createRequisition'} className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
                                                        <i className="fa-solid fa-sliders sub-menu-icon" />
                                                        Create Requisition
                                                    </NavLink>
                                                </li>

                                            ) : null
                                        }
                                        {
                                            checkPermission('requisition_list') ? (
                                                <li className="nav-item d-none d-lg-block">
                                                    <NavLink to={'/requisitionlist'} className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
                                                        <i className="fa-solid fa-sliders sub-menu-icon" />
                                                        Requisition List
                                                    </NavLink>
                                                </li>) : null
                                        }

                                    </ul>
                                </div>
                            </li>
                        ) : null
                    }

                    {/* {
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
                                    <span className="menu-title">Employee</span>
                                    <i className="menu-arrow" />
                                </a>
                                <div className="collapse" id="access">
                                    <ul className="nav flex-column sub-menu">
                                        {
                                            checkPermission('settings') ? (
                                                <li className="nav-item d-none d-lg-block">
                                                    <NavLink to={'/basicuser'} className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
                                                        <i className="fa-solid fa-sliders sub-menu-icon" />
                                                        Basic User
                                                    </NavLink>
                                                </li>
                                            ) : null
                                        }



                                    </ul>
                                </div>
                            </li>
                        ) : null
                    } */}

                    {
                        checkPermission('role') ? (
                            <NavLink className={({ isActive }) => isActive ? "nav-item active" : "nav-item"} to={"/requisitionForm"} target="_blank">
                                <span className="nav-link">
                                    <i className="fa fa-home menu-icon" />
                                    <span className="menu-title">Requisition Form</span>
                                </span>
                            </NavLink>
                        ) : null
                    }
                    {
                        checkPermission('role') ? (
                            <NavLink className={({ isActive }) => isActive ? "nav-item active" : "nav-item"} to={"/form"} target="_blank">
                                <span className="nav-link">
                                    <i className="fa fa-home menu-icon" />
                                    <span className="menu-title">Form</span>
                                </span>
                            </NavLink>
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
                                        {
                                            checkPermission('settings') ? (
                                                <li className="nav-item d-none d-lg-block">
                                                    <NavLink to={'/settings'} className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
                                                        <i className="fa-solid fa-sliders sub-menu-icon" />
                                                        Settings
                                                    </NavLink>
                                                </li>
                                            ) : null
                                        }
                                        {
                                            checkPermission('assign_role_and_permission') ? (
                                                <li className="nav-item d-none d-lg-block">
                                                    <NavLink to={'/assignRoleAndPermission'} className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
                                                        <i className="fa-solid fa-user-shield sub-menu-icon" />
                                                        Assign Role & Permission
                                                    </NavLink>
                                                </li>
                                            ) : null
                                        }
                                        {
                                            checkPermission('role') ? (
                                                <li className="nav-item d-none d-lg-block">
                                                    <NavLink to={'/role'} className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
                                                        <i className="fa-solid fa-user-shield sub-menu-icon" />
                                                        Role
                                                    </NavLink>
                                                </li>
                                            ) : null
                                        }

                                        {
                                            checkPermission('permission') ? (
                                                <li className="nav-item">
                                                    <NavLink to={'/permission'} className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
                                                        <i className="fa-solid fa-lock sub-menu-icon" />
                                                        Permission
                                                    </NavLink>
                                                </li>
                                            ) : null
                                        }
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