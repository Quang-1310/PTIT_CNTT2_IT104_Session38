import { createSlice } from "@reduxjs/toolkit";
import type { Book } from "../components/types";
import { addBook, deleteBook, editBook, getAllBook } from "../apis/bookeAPI";

type BookType = {
    status: "idle" | "pending" | "fulfilled" | "rejected";
    data: Book[];
    error: undefined | string
}

const initialState: BookType = {
    status: "idle",
    data: [],
    error: undefined
}

export const bookSlice = createSlice({
    name: "bookSlices",
    initialState,
    reducers:{},
    extraReducers(builder) {
        builder
        .addCase(getAllBook.pending, (state) => {state.status = "pending"})
        .addCase(getAllBook.fulfilled, (state,action) => {
            state.status = "fulfilled";
            state.data = action.payload
        })

        .addCase(addBook.pending, (state) =>{state.status = "pending"})
        .addCase(addBook.fulfilled, (state, action) => {
            state.status = "fulfilled";
            state.data.push(action.payload)
        })

        .addCase(deleteBook.pending, (state) => {state.status = "pending"})
        .addCase(deleteBook.fulfilled, (state, action) => {
            state.status = "fulfilled";
            state.data = state.data.filter((book) => book.id !== action.payload);
        })

        .addCase(editBook.pending, (state) => {(state.status = "pending")})
        .addCase(editBook.fulfilled, (state, action) => {
            state.status = "fulfilled";
            const updated = action.payload;
            const index = state.data.findIndex((book) => book.id === updated.id)
            if(index !== -1){
                state.data[index] = updated;
            }
        })
    },
})

export default bookSlice.reducer