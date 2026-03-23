package in.prins.restaurantservice.repository;

import in.prins.restaurantservice.entity.RestaurantEntity;
import org.springframework.data.geo.Distance;
import org.springframework.data.geo.Point;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface RestaurantRepository extends MongoRepository<RestaurantEntity, String> {
    Optional<RestaurantEntity> findByEmail(String email);
    List<RestaurantEntity> findByLocationNear(Point point, Distance distance);
}
