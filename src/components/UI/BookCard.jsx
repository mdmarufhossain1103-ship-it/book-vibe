import React from 'react';
import { FaRegStar } from "react-icons/fa";
import { Link } from 'react-router';

const BookCard = ({ book }) => {
    return (
        <Link to={`/bookdetails/${book.bookId}`} className="card bg-base-100 w-96 shadow-sm rounded-2xl">
            <div className='p-5'>
                <figure className='bg-gray-100'>
                    <img
                        src={book.image} className='h-[200px] flex items-center justify-center'
                        alt={book.bookName} />
                </figure>
            </div>
            <div className="card-body">
                <div className='flex justify-between'>
                    {
                        book.tags.map((tag, index) => {
                            return (
                                <div key={index} className="badge text-green-500 bg-gray-100 font-semibold">
                                    {tag}
                                </div>
                            )
                        })
                    }
                </div>

                <h2 className="card-title text-xl font-bold">
                    {book.bookName}
                </h2>
                <p>{book.author}</p>
                <p className='border-t border-dashed text-gray-400 my-2'></p>
                <div className="card-actions justify-between text-xl">
                    <div className="">{book.category}</div>
                    <div className="flex items-center gap-1">{book.rating} <FaRegStar /></div>
                </div>
            </div>
        </Link>
    );
};

export default BookCard;