import { HashRouter, Route, Routes } from 'react-router'
import Layout from './components/Layout'
import React from 'react'
import Login from './pages/user/Login'
import Settings from './pages/main/Settings'
import Role from './pages/access/Role'
import Permission from './pages/access/Permission'
import AssignRoleAndPermission from './pages/access/AssignRoleAndPermission'
import ForgetPassword from './pages/user/ForgetPassword'
import ResetPassword from './pages/user/Resetpassword'
import usePermissionCheck from './hooks/usePermissionCheck'
import AccessDenied from './pages/AccessDenied'
import BasicUser from './pages/Employee/BasicUser'
import Admin from './pages/Employee/Admin'
import Location from './pages/Location/Location'
import RequisitionForm from './RequisitionForm/RequisitionForm'
import Form from './RequisitionForm/Form'
import CreateRequisition from './pages/requisition/CreateRequisition'
import RouteEntry from './pages/main/Route'
import DeliveryPartner from './pages/Employee/DeliveryPartner'
import RequisitionList from './pages/requisition/RequisitionList'
import ViewRequisition from './pages/requisition/ViewRequisition'


const Router = () => {
    const checkPermission = usePermissionCheck();

    const AppLazy = React.lazy(() => import('./App'));

    return (
        <HashRouter>
            <Routes>
                <Route path="login" element={<Login />} />
                <Route path="forgetpassword" element={<ForgetPassword />} />

                {/* MAIN */}
                <Route element={<Layout />}>
                    <Route path="restpassword" element={<ResetPassword />} />
                    <Route
                        path="/"
                        element={
                            <React.Suspense fallback={<div style={{ margin: "100px" }}>Loading...</div>}>
                                <AppLazy />
                            </React.Suspense>
                        }
                    />
                    <Route path='settings' element={checkPermission('settings') ? <Settings /> : <AccessDenied />} />

                    {/* ACCESS */}
                    <Route path='role' element={checkPermission('role') ? <Role /> : <AccessDenied />} />
                    <Route path='permission' element={checkPermission('permission') ? <Permission /> : <AccessDenied />} />
                    <Route path='assignRoleAndPermission' element={checkPermission('assign_role_and_permission') ? <AssignRoleAndPermission /> : <AccessDenied />} />

                    {/* MASTER ENTRY */}
                    <Route path='location' element={checkPermission('location') ? <Location /> : <AccessDenied />} />
                    <Route path='routeEntry' element={checkPermission('delivery_route') ? <RouteEntry /> : <AccessDenied />} />

                    {/* EMPLOYEE OR USER */}
                    <Route path='basicuser' element={checkPermission('besic_user') ? <BasicUser /> : <AccessDenied />} />
                    <Route path='admin' element={checkPermission('admin') ? <Admin /> : <AccessDenied />} />
                    <Route path='deliverypatner' element={checkPermission('delivery_partner') ? <DeliveryPartner /> : <AccessDenied />} />

                    {/* REQUISITION */}
                    <Route path="createRequisition" element={checkPermission('create_requisition') ? <CreateRequisition /> : <AccessDenied />} />
                    <Route path='requisitionlist' element={checkPermission('requisition_list') ? <RequisitionList /> : <AccessDenied />} />
                    <Route path='viewRequisition/:requisitionId' element={checkPermission('requisition_list') ? <ViewRequisition /> : <AccessDenied />} />

                    <Route path="requisitionForm" element={checkPermission('settings') ? <RequisitionForm /> : <AccessDenied />} />
                    <Route path="form" element={checkPermission('settings') ? <Form /> : <AccessDenied />} />
                </Route>


            </Routes>
        </HashRouter>
    )
}

export default Router