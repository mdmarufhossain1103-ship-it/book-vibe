import React, { use } from 'react';
import BookCard from '../UI/BookCard';

const booksPromise = fetch('/booksData.json').then(res=>res.json());

const Allbooks = () => {
    const books = use(booksPromise);
    // console.log(books,"books");
    return (
        <div className='max-w-[80%] mx-auto'>
            <h2 className='text-center text-3xl font-bold'>Books</h2>

            <div className='grid grid-cols-1 md:grid-cols-3 mt-10 gap-5'>
            {
                books.map(book=>{
                    return(
                        <BookCard key={book.bookId} book={book}></BookCard>
                    )
                })
            }
        </div>
        </div>
    );
};

export default Allbooks;