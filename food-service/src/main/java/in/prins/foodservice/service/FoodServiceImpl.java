package in.prins.foodservice.service;

import in.prins.foodservice.entity.FoodEntity;
import in.prins.foodservice.io.FoodRequest;
import in.prins.foodservice.io.FoodResponse;
import in.prins.foodservice.repository.FoodRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class FoodServiceImpl implements FoodService {

    private final FoodRepository foodRepository;

    @Override
    public FoodResponse addFood(FoodRequest request) {
        FoodEntity entity = FoodEntity.builder()
                .name(request.getName())
                .description(request.getDescription())
                .price(request.getPrice())
                .category(request.getCategory())
                .imageUrl(request.getImageUrl())
                .restaurantId(request.getRestaurantId())
                .restaurantName(request.getRestaurantName())
                .build();
        entity = foodRepository.save(entity);
        return convertToResponse(entity);
    }

    @Override
    public List<FoodResponse> getFoodsByRestaurant(String restaurantId) {
        return foodRepository.findByRestaurantId(restaurantId).stream()
                .map(this::convertToResponse)
                .collect(Collectors.toList());
    }

    @Override
    public FoodResponse getFoodById(String foodId) {
        return foodRepository.findById(foodId)
                .map(this::convertToResponse)
                .orElseThrow(() -> new RuntimeException("Food not found"));
    }

    @Override
    public List<FoodResponse> getAllFoods() {
        return foodRepository.findAll().stream()
                .map(this::convertToResponse)
                .collect(Collectors.toList());
    }

    @Override
    public void deleteFood(String foodId) {
        foodRepository.deleteById(foodId);
    }

    private FoodResponse convertToResponse(FoodEntity entity) {
        return FoodResponse.builder()
                .id(entity.getId())
                .name(entity.getName())
                .description(entity.getDescription())
                .price(entity.getPrice())
                .category(entity.getCategory())
                .imageUrl(entity.getImageUrl())
                .restaurantId(entity.getRestaurantId())
                .restaurantName(entity.getRestaurantName())
                .build();
    }
}
