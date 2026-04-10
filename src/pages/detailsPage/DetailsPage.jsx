import { useContext } from 'react';
import { useLoaderData, useParams } from 'react-router';
import { bookContext } from '../../context/ContextProvider';



const DetailsPage = () => {
    const { bookId } = useParams();
    // console.log("params", bookId);
    const { handleMarkRead, handleMarkWishlist } = useContext(bookContext);
    const books = useLoaderData();
    // console.log("books", books);

    const expectedBook = books.find(book => book.bookId == bookId);
    // console.log(expectedBook);
    return (
        <div className="grid grid-cols-2  max-w-[80%] mx-auto my-10">
            <figure className='bg-base-200 rounded-3xl flex items-center justify-center'>
                <img className='h-[400px]'
                    src={expectedBook.image}
                    alt={expectedBook.bookName} />
            </figure>
            <div className="card-body">
                <h2 className="card-title text-2xl font-bold">{expectedBook.bookName}</h2>
                <p className='text-xl my-5'>{expectedBook.author}</p>
                <div className='border-t border-b'>
                    <span className='text-xl'>{expectedBook.category}</span>
                </div>
                <p className='py-3 text-gray-500'><span className='font-bold text-black'>Review: </span>{expectedBook.review}</p>
                <div className='flex gap-5'>
                    {
                        expectedBook.tags.map((tag, index) => {
                            return (
                                <div key={index} className="badge text-green-500 bg-gray-100 font-semibold">
                                     <span>#{tag}</span>
                                </div>
                            )
                        })
                    }
                </div>
                    <div className='py-2'>
                        <p className='grid grid-cols-2 font-bold'><span className='text-gray-400'>Number of pages: </span>{expectedBook.totalPages}</p>
                    </div>
                    <div>
                    <p className='grid grid-cols-2 font-bold'><span className='text-gray-400'>Publisher: </span>{expectedBook.publisher}</p>
                    </div>
                    <div className='py-2'>
                    <p className='grid grid-cols-2 font-bold'><span className='text-gray-400'>Year of Publishing: </span>{expectedBook.yearOfPublishing}</p>
                    </div>
                    <div>
                    <p className='grid grid-cols-2 font-bold'><span className='text-gray-400'>Rating: </span>{expectedBook.rating}</p>
                    </div>
                <div className="card-actions mt-5">
                    <button className="btn" onClick={() => handleMarkRead(expectedBook)}>Read</button>
                    <button className="btn bg-[#50B1C9]" onClick={() => handleMarkWishlist(expectedBook)}>Wishlist</button>
                </div>
            </div>
        </div>
    );
};

export default DetailsPage;