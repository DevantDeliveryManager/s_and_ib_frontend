import { createSlice } from "@reduxjs/toolkit";


const ProductSlice = createSlice({
    name: "Product",
    initialState: {
        isProuctFetch: <Boolean>false,
        products: <any>[],
    },
    reducers: {
        saveProduct: (state, action) => {
            state.products = [action.payload, ...state.products];
        },
        getProduct: (state, action) => {
            state.products = action.payload;
            state.isProuctFetch = true;
        },
        updateProduct: (state, action) => {
            const index = state.products.findIndex((product: any) => product._id === action.payload._id);
            state.products[index] = action.payload;
        },
        deleteProduct: (state, action) => {
            state.products = state.products.filter((x: any) => x._id !== action.payload);
        }
    }
});

export const { saveProduct, getProduct, updateProduct, deleteProduct } = ProductSlice.actions;
export default ProductSlice.reducer;