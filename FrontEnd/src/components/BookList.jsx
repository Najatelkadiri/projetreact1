
import { useEffect, useState } from "react"
import { getBooks } from "../api/booksApi"
import BookCard from "./BookCard"


function BookList() {
    const[books,setBooks]=useState([])
    useEffect(()=>{
        fetchBooks()
    },[])
    async function fetchBooks() {
        const data=await getBooks()
        setBooks(data)
    }
    return (
        <>
        {books.map(b=><BookCard book={b}/>)}
        </>
    )
        
}

export default BookList