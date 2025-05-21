import { Outlet, useNavigate } from 'react-router'
import Header from './Header'
import Sidebar from './Sidebar'
import { useDispatch, useSelector } from 'react-redux'
import { useEffect } from 'react'
import { RootState } from '../redux/store'
import { getLoggedIdUserApi } from '../apis/auth'
import { setLoggedInUser, setPermissions } from '../redux/slices/AuthSlice'

const Layout = () => {

    const { user, loggedIn } = useSelector((state: RootState) => state.AuthSlice);
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const getCurrentUser = async () => {
        const request: any = await getLoggedIdUserApi();
        if (request.status === 200) {
            const response = await request.json();
            dispatch(setLoggedInUser(response.logedInUser));
            dispatch(setPermissions(response.permissionsArray));
        } else {
            navigate('login');
        }
    }

    useEffect(() => {
        if (!user && !loggedIn) {
            getCurrentUser();
            
        }
    }, [user, loggedIn])


    return (
        <>
            <div className="container-scroller">
                <Header />
                <div className="container-fluid page-body-wrapper">
                    <Sidebar />
                    <div className="main-panel">
                        <div className="content-wrapper">

                            <Outlet />

                            <footer className="footer">
                                <div className="d-sm-flex justify-content-center justify-content-sm-between">
                                    <span className="text-muted text-center text-sm-left d-block d-sm-inline-block">
                                        Copyright © 2025{" "}
                                        <a href="#" target="_blank">
                                            SRNOVELTY
                                        </a>
                                        . All rights reserved.
                                    </span>
                                    <span className="float-none float-sm-right d-block mt-1 mt-sm-0 text-center">
                                        Design & Develop by <a href="https://devantitsolutions.com" target='_blank'><b> Devant </b></a>
                                        <i className="far fa-heart text-danger" />
                                    </span>
                                </div>
                            </footer>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Layout