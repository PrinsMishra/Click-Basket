package in.prins.foodservice.service;

import in.prins.foodservice.io.FoodRequest;
import in.prins.foodservice.io.FoodResponse;

import java.util.List;

public interface FoodService {
    FoodResponse addFood(FoodRequest request);
    List<FoodResponse> getFoodsByRestaurant(String restaurantId);
    FoodResponse getFoodById(String foodId);
    List<FoodResponse> getAllFoods();
    void deleteFood(String foodId);
}
