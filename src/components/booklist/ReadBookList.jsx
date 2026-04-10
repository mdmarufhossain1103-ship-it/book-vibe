import React, { useContext } from 'react';
import { bookContext } from '../../context/ContextProvider';
import BookCard from '../UI/BookCard';


const ReadBookList = () => {
    const { storedBooks} = useContext(bookContext);
    if (storedBooks.length === 0) {
        return <h2 className='flex justify-center items-center text-2xl font-bold h-[70vh] bg-gray-200 rounded-2xl mt-10'>No read list data found.</h2>
    }
    return (
        <div className='grid grid-cols-3 gap-5 mt-10'>
            {
                storedBooks?.map(book=> <BookCard key={book.bookId} book={book}></BookCard>)
            }
        </div>
    );
};

export default ReadBookList;