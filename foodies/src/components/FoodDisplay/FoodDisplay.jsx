import React, { useContext } from 'react';
import { StoreContext } from '../../context/StoreContext';
import FoodItem from '../FoodItem/FoodItem';

const FoodDisplay = ({category, searchText}) => {

    const {foodList} = useContext(StoreContext);
    const filteredFoods = foodList.filter(food => (
        (category === 'All' || food.category === category) &&
        food.name.toLowerCase().includes(searchText.toLowerCase())
    ));
  return (
    <div className="container py-5">
        <div className="d-flex align-items-center justify-content-between mb-5 px-3">
            <h2 className="fw-800 m-0" style={{fontSize: '24px', letterSpacing: '-0.3px'}}>What's on your mind?</h2>
            <div className="text-muted small fw-500">{filteredFoods.length} items found</div>
        </div>
        <div className="row g-4 px-3">
            {filteredFoods.length > 0 ? (
                filteredFoods.map((food, index) => (
                    <FoodItem key={index} 
                        name={food.name} 
                        description={food.description}
                        id={food.id}
                        imageUrl={food.imageUrl}
                        price={food.price} />
                ))
            ) : (
                <div className="col-12 text-center py-5">
                    <div className="mb-4"><i className="bi bi-search fs-1 opacity-25"></i></div>
                    <h4 className="fw-700">Oops! No items found.</h4>
                    <p className="text-muted">Try searching for something else or browse categories.</p>
                </div>
            )}
        </div>
    </div>
  )
}

export default FoodDisplay;