package in.bushansirgur.foodiesapi.repository;

import in.bushansirgur.foodiesapi.entity.FoodEntity;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface FoodRepository extends MongoRepository<FoodEntity, String> {
    List<FoodEntity> findByRestaurantId(String restaurantId);
}
