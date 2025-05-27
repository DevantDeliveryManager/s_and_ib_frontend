import { configureStore } from "@reduxjs/toolkit";
import AuthSlice from "./slices/AuthSlice.ts";
import LoadingSlice from "./slices/LoadingSlice.ts";
import DesignationSlice from "./slices/DesignationSlice.ts";
import EmployeeSlice from "./slices/EmployeeSlice.ts";
import PermissionSlice from "./slices/PermissionSlice.ts";
import RoleSlice from "./slices/RoleSlice.ts";
import PayrollHeadSlice from "./slices/HR/PayrollHeadSlice.ts";
import LocationSlice from './slices/Location.ts'
import RouteSlice from './slices/RouteSlice.ts'
import RequisitionSlice from './slices/RequisitionSlice.ts'
import RejectReasonSlice from "./slices/RejectReason.ts";

const store = configureStore({
    reducer: {
        LoadingSlice,
        AuthSlice,
        DesignationSlice,
        EmployeeSlice,
        PermissionSlice,
        RoleSlice,
        PayrollHeadSlice,
        LocationSlice,
        RouteSlice,
        RequisitionSlice,
        RejectReasonSlice

    }
})

export type RootState = ReturnType<typeof store.getState>;
export default store;