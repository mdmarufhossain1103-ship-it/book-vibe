import { useContext } from 'react';
import { bookContext } from '../../context/ContextProvider';
import BookCard from '../UI/BookCard';

const WishBookList = () => {
    const { wishlist } = useContext(bookContext);

    if (wishlist.length===0){
        return <h2 className='flex justify-center items-center text-2xl font-bold h-[70vh] bg-gray-200 rounded-2xl mt-10'>No wish list data found.</h2>
    }
    return (
        <div className='grid grid-cols-3 gap-5 mt-10'>
            {
                wishlist?.map(book => <BookCard key={book.bookId} book={book}></BookCard>)
            }
        </div>
    );
};

export default WishBookList;