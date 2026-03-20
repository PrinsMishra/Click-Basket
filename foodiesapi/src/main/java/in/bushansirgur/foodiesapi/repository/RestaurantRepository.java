package in.bushansirgur.foodiesapi.repository;

import in.bushansirgur.foodiesapi.entity.RestaurantEntity;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface RestaurantRepository extends MongoRepository<RestaurantEntity, String> {
    Optional<RestaurantEntity> findByEmail(String email);
}
