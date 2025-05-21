import { createSlice } from "@reduxjs/toolkit";

const ProductSubCategorySlice = createSlice({
    name: "Product Sub Category",
    initialState: {
        issubcategoriesFetch: <Boolean>false,
        subcategories: <any>[],
    },
    reducers: {
        saveSubProductCategory: (state, action) => {
            state.subcategories = [action.payload, ...state.subcategories];
        },
        getSubProductCategory: (state, action) => {
            state.subcategories = action.payload;
            state.issubcategoriesFetch = true;
        },
        updateSubProductCategory: (state, action) => {
            const index = state.subcategories.findIndex((category: any) => category._id === action.payload._id);
            state.subcategories[index] = action.payload;
        },
        deleteSubProductCategory: (state, action) => {
            state.subcategories = state.subcategories.filter((x: any) => x._id !== action.payload);
        }
    }
});

export const { saveSubProductCategory, getSubProductCategory, updateSubProductCategory, deleteSubProductCategory } = ProductSubCategorySlice.actions;
export default ProductSubCategorySlice.reducer;