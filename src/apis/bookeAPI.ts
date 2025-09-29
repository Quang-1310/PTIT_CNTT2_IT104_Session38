import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import type { Book } from "../components/types";

export const getAllBook = createAsyncThunk(
    "books/getAllBook",
    async() => {
        try {
            const res = await axios.get("http://localhost:8080/books");
            return res.data            
        } catch (error) {
            console.log(error);
        }
    }
)

export const addBook = createAsyncThunk(
    "books/addBook",
    async(newBook: Book) => {
        try {
            const res = await axios.post("http://localhost:8080/books", newBook);
            return res.data
        } catch (error) {
            console.log(error);
            
        }
    }
)

export const deleteBook = createAsyncThunk(
    "books/deleteBook",
    async (id: string) => {
        try {
            await axios.delete(`http://localhost:8080/books/${id}`);
            return id            
        } catch (error) {
            console.log(error);
        }
    }
)

export const editBook = createAsyncThunk(
    "books/editBook",
    async(book: Book) => {
        try {
            const res = await axios.patch(`http://localhost:8080/books/${book.id}`, book);
            return res.data
        } catch (error) {
            console.log(error);
        }
    }
)