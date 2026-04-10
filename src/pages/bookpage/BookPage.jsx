import React from 'react';
// import { bookContext } from '../../context/ContextProvider';
// import { useContext } from 'react';
import { Tab, Tabs, TabList, TabPanel } from 'react-tabs';
import 'react-tabs/style/react-tabs.css';
import ReadBookList from '../../components/booklist/ReadBookList';
import WishBookList from '../../components/booklist/wishBookList';

const BookPage = () => {
    // const { storedBooks, wishlist } = useContext(bookContext);
    // console.log(storedBooks,wishlist)
    return (
        <div className='max-w-[80%] mx-auto'>
            <Tabs>
                <TabList>
                    <Tab>Read List</Tab>
                    <Tab>Wish List</Tab>
                </TabList>

                <TabPanel>
                    <ReadBookList></ReadBookList>
                </TabPanel>
                <TabPanel>
                    <WishBookList></WishBookList>
                </TabPanel>
            </Tabs>
        </div>
    );
};

export default BookPage;