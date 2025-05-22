import { configureStore } from "@reduxjs/toolkit";
import AuthSlice from "./slices/AuthSlice.ts";
import LoadingSlice from "./slices/LoadingSlice.ts";
import ProductCategorySlice from "./slices/ProductCategorySlice.ts";
import ProductSlice from "./slices/ProductSlice.ts";
import EnquireSlice from "./slices/EnquireSlice.ts";
import VendorSlice from "./slices/VendorSlice.ts";
import VendorProposalSlice from "./slices/VendorProposalSlice.ts";
import PolishingVendorSlice from "./slices/PolishingVendorSlice.ts";
import StoreWarehouseSlice from "./slices/StoreWarehouseSlice.ts";
import SendPolishingSlice from "./slices/SendPolishingSlice.ts";
import BlogSlice from "./slices/BlogSlice.ts";
import ReturnVendorProposalSlice from "./slices/ReturnVendorProposalSlice.ts";
import CouponSlice from "./slices/CouponSlice.ts";
import DesignationSlice from "./slices/DesignationSlice.ts";
import EmployeeSlice from "./slices/EmployeeSlice.ts";
import PermissionSlice from "./slices/PermissionSlice.ts";
import RoleSlice from "./slices/RoleSlice.ts";
import RetailCustomerSlice from "./slices/RetailCustomerSlice.ts";
import WholesaleCustomerSlice from "./slices/WholesaleCustomerSlice.ts";
import PayrollHeadSlice from "./slices/HR/PayrollHeadSlice.ts";
import SendForRepolishingSlice from "./slices/SendForRepolishingSlice.ts";
import ProductSubCategorySlice from './slices/ProductSubCategorySlice.ts';
import CuttingAndEdgingVendorSlice from './slices/CuttingAndEdgingVendorSlice.ts'
import SendCuttingAndEdgingSlice from './slices/SendCuttingAndEdgingSlice.ts'
import LocationSlice from './slices/Location.ts'
const store = configureStore({
    reducer: {
        LoadingSlice,
        AuthSlice,
        ProductCategorySlice,
        ProductSlice,
        EnquireSlice,
        VendorSlice,
        VendorProposalSlice,
        PolishingVendorSlice,
        StoreWarehouseSlice,
        SendPolishingSlice,
        BlogSlice,
        ReturnVendorProposalSlice,
        CouponSlice,
        DesignationSlice,
        EmployeeSlice,
        PermissionSlice,
        RoleSlice,
        RetailCustomerSlice,
        WholesaleCustomerSlice,
        PayrollHeadSlice,
        SendForRepolishingSlice,
        ProductSubCategorySlice,
        CuttingAndEdgingVendorSlice,
        SendCuttingAndEdgingSlice,
        LocationSlice
    }
})

export type RootState = ReturnType<typeof store.getState>;
export default store;