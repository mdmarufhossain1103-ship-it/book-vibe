import React, { createContext, useState } from 'react';
import { ToastContainer, toast } from 'react-toastify';

export const bookContext = createContext();

const ContextProvider = ({children}) => {

    const [storedBooks, setStoredBooks] = useState([]);
    const [wishlist,setWishlist] = useState([]);

    const handleMarkRead = (currentBook) => {
        const isExistBook = storedBooks.find(book=> book.bookId === currentBook.bookId);

        if (isExistBook){
            toast.error("This book already exist");
        }else{
            setStoredBooks ([...storedBooks,currentBook]);
            toast.success(`${currentBook.bookName} is added read list.`)
        }
    };




    const handleMarkWishlist = (currentBook) => {
        const isExistBook = wishlist.find(book=> book.bookId === currentBook.bookId);


        const isExsists = storedBooks.find(book => book.bookId === currentBook.bookId);
        if (isExsists) {
            toast.error("This book is already in read list");
            return;
        }

        if (isExistBook){
            toast.error("This book already exist");
        }else{
            setWishlist ([...wishlist,currentBook]);
            toast.success(`${currentBook.bookName} is added wishlist.`)
        }
    };
    const data={
        storedBooks,
        setStoredBooks,
        handleMarkRead,
        wishlist,
        setWishlist,
        handleMarkWishlist,
    }
    return <bookContext.Provider value={data}>{children}</bookContext.Provider>;
};

export default ContextProvider;