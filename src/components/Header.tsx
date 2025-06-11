import { NavLink, useNavigate } from "react-router";
import { getNotificationByUserApi, logoutUserApi, showNotificationApi } from "../apis/auth";
import { useDispatch } from "react-redux";
import { logOutUser } from "../redux/slices/AuthSlice";
import { useToast } from "../hooks/useToast";
import { Toast } from "primereact/toast";
import { useEffect, useState } from "react";

// import { io } from "socket.io-client";
// const socket = io(`${import.meta.env.VITE_SOCKET_URL}`);


const Header = (props: any) => {

    const { user } = props;

    const { toast, show } = useToast();
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const [notifications, setNotifications] = useState<any>([]);

    const handleLogout = async () => {
        try {
            const response: any = await logoutUserApi();
            if (response.status === 200) {
                dispatch(logOutUser());
                window.location.reload();
                navigate("/signin");
            } else {
                show("error", "Error", response.message);
            }
        } catch (error: any) {
            console.log(error);
            show("error", "Error", error.message);
        }
    }

    const getNotification = async () => {
        try {
            const request: any = await getNotificationByUserApi();
            const response = await request.json();
            if (request.status === 200) {
                setNotifications(response.getData);
            } else {
                show("info", "Sorry!", response.message);
            }
        } catch (error: any) {
            show("error", "Sorry!", error.message);
        }
    }

    const showNotification = async () => {
        try {
            const response: any = await showNotificationApi();
            if (response.status === 200) {
                window.location.reload();
            } else {
                show("error", "Error", response.message);
            }
        } catch (error: any) {
            console.log(error);
            show("error", "Error", error.message);
        }
    }
    useEffect(() => {
        setNotifications([]);
        getNotification();

        // socket.on("notifications", (data) => {
        //     setNotifications((pre: any) => ([...data.notifications, ...pre]));
        // });

        // return () => {
        //     socket.off("notifications");
        // };
    }, []);


    return (
        <>
            <Toast ref={toast} />
            <nav className="navbar col-lg-12 col-12 p-0 fixed-top d-flex flex-row default-layout-navbar">
                <div className="text-center navbar-brand-wrapper d-flex align-items-center justify-content-center">
                    <NavLink className="navbar-brand brand-logo" to={"/"}>
                        {/* <img src="/assets/images/logo.png" alt="logo" /> */}
                        <img src="./assets/images/sib-logo-2023-min.webp" alt="image" />

                    </NavLink>
                    <NavLink className="navbar-brand brand-logo" to={"/"}>
                        {/* <img src="/assets/images/logo.png" alt="logo" /> */}
                        <img src="./assets/images/pcchandrajewel.png" alt="image"></img>

                    </NavLink>
                    <a className="navbar-brand brand-logo-mini" href=" ">
                        <img src="./assets/images/sib-logo-2023-min.webp" alt="logo" />
                    </a>
                </div>
                <div className="navbar-menu-wrapper d-flex align-items-stretch">
                    <button
                        className="navbar-toggler navbar-toggler align-self-center"
                        type="button"
                        data-toggle="minimize"
                    >
                        <span className="fas fa-bars" />
                    </button>
                    <ul className="navbar-nav">
                        {/* <li className="nav-item nav-search d-none d-md-flex">
                            <div className="nav-link">
                                <div className="input-group">
                                    <div className="input-group-prepend">
                                        <span className="input-group-text">
                                            <i className="fas fa-search" />
                                        </span>
                                    </div>
                                    <input
                                        type="text"
                                        className="form-control"
                                        placeholder="Search"
                                        aria-label="Search"
                                    />
                                </div>
                            </div>
                        </li> */}
                    </ul>
                    <ul className="navbar-nav navbar-nav-right">
                        {/* <li className="nav-item d-none d-lg-flex">
                            <a className="nav-link" href="#">
                                <span className="btn btn-primary">+ Create new</span>
                            </a>
                        </li> */}
                        {/* <li className="nav-item dropdown d-none d-lg-flex">
                            <div className="nav-link">
                                <span
                                    className="dropdown-toggle btn btn-outline-dark"
                                    id="languageDropdown"
                                    data-toggle="dropdown"
                                >
                                    English
                                </span>
                                <div
                                    className="dropdown-menu navbar-dropdown"
                                    aria-labelledby="languageDropdown"
                                >
                                    <a className="dropdown-item font-weight-medium" href="#">
                                        French
                                    </a>
                                    <div className="dropdown-divider" />
                                    <a className="dropdown-item font-weight-medium" href="#">
                                        Espanol
                                    </a>
                                    <div className="dropdown-divider" />
                                    <a className="dropdown-item font-weight-medium" href="#">
                                        Latin
                                    </a>
                                    <div className="dropdown-divider" />
                                    <a className="dropdown-item font-weight-medium" href="#">
                                        Arabic
                                    </a>
                                </div>
                            </div>
                        </li> */}
                        <li className="nav-item dropdown">
                            <a
                                className="nav-link count-indicator dropdown-toggle"
                                id="notificationDropdown"
                                href="#"
                                data-toggle="dropdown"
                            >
                                <i className="fas fa-bell mx-0" />
                                {
                                    notifications?.filter((x: any) => x.status == 'unseen').length >= 1 ? (<span className="count">{notifications?.filter((x: any) => x.status == 'unseen').length}</span>) : null
                                }
                            </a>
                            <div
                                className="dropdown-menu dropdown-menu-right navbar-dropdown preview-list"
                                aria-labelledby="notificationDropdown"
                            >
                                <a className="dropdown-item">
                                    <p className="mb-0 font-weight-normal float-left">
                                        You have {notifications?.filter((x: any) => x.status == 'unseen').length} Unread notifications
                                    </p>
                                    <button className="badge badge-pill badge-warning float-right" onClick={showNotification}>
                                        Mark as read
                                    </button>
                                </a>

                                <div style={{ height: '525px', overflowY: 'auto' }}>
                                    {
                                        notifications?.map((x: any) => (
                                            <div key={x._id}>
                                                <div className="dropdown-divider" />
                                                <a className={x.status == 'unseen' ? "dropdown-item preview-item bg-secondary" : "dropdown-item preview-item"}>
                                                    <div className="preview-thumbnail">
                                                        <div className="preview-icon bg-danger">
                                                            <i className="far fa-envelope mx-0" />
                                                        </div>
                                                    </div>
                                                    <div className="preview-item-content">
                                                        <h6 className="preview-subject font-weight-medium">
                                                            {x.title}
                                                        </h6>
                                                        <p className="font-weight-light small-text">{x.description}</p>
                                                    </div>
                                                </a>
                                            </div>
                                        ))
                                    }
                                </div>

                            </div>
                        </li>
                        <li className="nav-item nav-profile dropdown">
                            <a
                                className="nav-link dropdown-toggle"
                                href="#"
                                data-toggle="dropdown"
                                id="profileDropdown"
                            >
                                <img src={user?.photo ? user?.photo : './assets/images/user.png'} alt="profile" />
                            </a>
                            <div
                                className="dropdown-menu dropdown-menu-right navbar-dropdown"
                                aria-labelledby="profileDropdown"
                            >
                                <NavLink to={"restpassword"} className="dropdown-item" style={{ cursor: "pointer" }}>
                                    <i className="fas fa-key text-primary" style={{ marginRight: "8px" }} />
                                    Reset Password
                                </NavLink>

                                <div className="dropdown-divider" />
                                <a className="dropdown-item" onClick={handleLogout} style={{ cursor: "pointer" }}>
                                    <i className="fas fa-power-off text-primary" />
                                    Logout
                                </a>
                            </div>
                        </li>
                        {/* <li className="nav-item nav-settings d-none d-lg-block">
                            <a className="nav-link" href="#">
                                <i className="fas fa-ellipsis-h" />
                            </a>
                        </li> */}
                    </ul>
                    <button
                        className="navbar-toggler navbar-toggler-right d-lg-none align-self-center"
                        type="button"
                        data-toggle="offcanvas"
                    >
                        <span className="fas fa-bars" />
                    </button>
                </div>
            </nav>
        </>
    )
}

export default Header