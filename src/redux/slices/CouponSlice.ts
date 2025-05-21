import { createSlice } from "@reduxjs/toolkit";


const CouponSlice = createSlice({
    name: "Coupon",
    initialState: {
        isFetchCoupons: <Boolean>false,
        coupons: <any>[],
    },
    reducers: {
        saveCoupon: (state, action) => {
            state.coupons = [action.payload, ...state.coupons];
        },
        getCoupon: (state, action) => {
            state.coupons = action.payload;
            state.isFetchCoupons = true;
        },
        updateCoupon: (state, action) => {
            const index = state.coupons.findIndex((vendor: any) => vendor._id === action.payload._id);
            state.coupons[index] = action.payload;
        },
        deleteCoupon: (state, action) => {
            state.coupons = state.coupons.filter((x: any) => x._id !== action.payload._id);
        }
    }
});

export const { saveCoupon, getCoupon, updateCoupon, deleteCoupon } = CouponSlice.actions;
export default CouponSlice.reducer;