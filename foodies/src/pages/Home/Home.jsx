import Header from '../../components/Header/Header';
import ExploreMenu from '../../components/ExploreMenu/ExploreMenu';
import FoodDisplay from '../../components/FoodDisplay/FoodDisplay';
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
        
        {/* Featured Food Items */}
        <div className="mt-5">
          <FoodDisplay category={category} searchText={""} />
        </div>
      </div>
    </main>
  );
}

export default Home;