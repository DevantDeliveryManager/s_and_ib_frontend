import { createSlice } from "@reduxjs/toolkit";


const ProductCategorySlice = createSlice({
    name: "Product Category",
    initialState: {
        isFetch: <Boolean>false,
        categories: <any>[],
    },
    reducers: {
        saveProductCategory: (state, action) => {
            state.categories = [action.payload, ...state.categories];
        },
        getProductCategory: (state, action) => {
            state.categories = action.payload;
            state.isFetch = true;
        },
        updateProductCategory: (state, action) => {
            const index = state.categories.findIndex((category: any) => category._id === action.payload._id);
            state.categories[index] = action.payload;
        },
        deleteProductCategory: (state, action) => {
            state.categories = state.categories.filter((x: any) => x._id !== action.payload);
        }
    }
});

export const { saveProductCategory, getProductCategory, updateProductCategory, deleteProductCategory } = ProductCategorySlice.actions;
export default ProductCategorySlice.reducer;