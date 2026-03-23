import ExploreMenu from '../../components/ExploreMenu/ExploreMenu';
import NearbyRestaurants from '../../components/NearbyRestaurants/NearbyRestaurants';
import { useState } from 'react';

const Home = ({ userLocation }) => {
  const [category, setCategory] = useState('All');
  return (
    <main>
      <div className='container py-2'>
        <ExploreMenu category={category} setCategory={setCategory} />
        {/* Swiggy-like Restaurant Slider & Online Delivery Sections */}
        <NearbyRestaurants location={userLocation} />
      </div>
    </main>
  );
}

export default Home;