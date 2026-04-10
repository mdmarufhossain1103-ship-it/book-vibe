import React from 'react';
import Banner from '../../components/homePage/Banner';
import Allbooks from '../../components/homePage/Allbooks';

const HomePage = () => {
    return (
        <div>
            <h2>
                <Banner></Banner>
                <Allbooks></Allbooks>
            </h2>
        </div>
    );
};

export default HomePage;