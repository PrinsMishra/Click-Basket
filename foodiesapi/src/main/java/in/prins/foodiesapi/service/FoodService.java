package in.prins.foodiesapi.service;

import in.prins.foodiesapi.io.FoodRequest;
import in.prins.foodiesapi.io.FoodResponse;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

public interface FoodService {

    String uploadFile(MultipartFile file);

    FoodResponse addFood(FoodRequest request, MultipartFile file);

    List<FoodResponse> readFoods();

    FoodResponse readFood(String id);

    boolean deleteFile(String filename);

    void deleteFood(String id);
    List<FoodResponse> readFoodsByRestaurant(String restaurantId);
}
