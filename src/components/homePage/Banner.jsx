import React from 'react';
import bookImg from '../../assets/pngwing 1.png'

const Banner = () => {
    return (
        <div className='my-15'>
     <div className="hero bg-base-200 min-h-[60vh] max-w-[80%] rounded-2xl mx-auto">
  <div className="hero-content flex-col lg:flex-row-reverse lg:gap-90">
    <img
      src={bookImg}
      alt='Book image'
      className="max-w-sm rounded-lg"
    />
    <div>
      <h1 className="text-5xl font-bold mb-10">Books to freshen up <br /> your bookshelf</h1>
      <button className="btn bg-[#23BE0A] text-white">View The List</button>
    </div>
  </div>
</div>
        </div>
    );
};

export default Banner;