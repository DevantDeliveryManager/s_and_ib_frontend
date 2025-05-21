import { createSlice } from "@reduxjs/toolkit";


const BlogSlice = createSlice({
    name: "Blog",
    initialState: {
        isBlogFetch: <Boolean>false,
        blogs: <any>[],
    },
    reducers: {
        saveBlog: (state, action) => {
            state.blogs = [action.payload, ...state.blogs];
        },
        getBlog: (state, action) => {
            state.blogs = action.payload;
            state.isBlogFetch = true;
        },
        updateBlog: (state, action) => {
            const index = state.blogs.findIndex((blogs: any) => blogs._id === action.payload._id);
            state.blogs[index] = action.payload;
        },
        deleteBlog: (state, action) => {
            state.blogs = state.blogs.filter((x: any) => x._id !== action.payload);
        }
    }
});

export const { saveBlog, getBlog, updateBlog, deleteBlog } = BlogSlice.actions;
export default BlogSlice.reducer;