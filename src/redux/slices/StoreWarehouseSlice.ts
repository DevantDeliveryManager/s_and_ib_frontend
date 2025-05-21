import { createSlice } from "@reduxjs/toolkit";


const StoreWarehouseSlice = createSlice({
    name: "Store & Warehouse",
    initialState: {
        isFetchStoreWarehouse: <Boolean>false,
        storeWarehouses: <any>[],
    },
    reducers: {
        saveStoreWarehouse: (state, action) => {
            state.storeWarehouses = [action.payload, ...state.storeWarehouses];
        },
        getStoreWarehouse: (state, action) => {
            state.storeWarehouses = action.payload;
            state.isFetchStoreWarehouse = true;
        },
        updateStoreWarehouse: (state, action) => {
            const index = state.storeWarehouses.findIndex((x: any) => x._id === action.payload._id);
            state.storeWarehouses[index] = action.payload;
        },
        deleteStoreWarehouse: (state, action) => {
            state.storeWarehouses = state.storeWarehouses.filter((x: any) => x._id !== action.payload);
        }
    }
});

export const { saveStoreWarehouse, getStoreWarehouse, updateStoreWarehouse, deleteStoreWarehouse } = StoreWarehouseSlice.actions;
export default StoreWarehouseSlice.reducer;