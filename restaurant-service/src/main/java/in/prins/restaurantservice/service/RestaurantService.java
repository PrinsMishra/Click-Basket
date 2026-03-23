package in.prins.restaurantservice.service;

import in.prins.restaurantservice.io.RestaurantRequest;
import in.prins.restaurantservice.io.RestaurantResponse;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

public interface RestaurantService {
    RestaurantResponse registerRestaurant(RestaurantRequest request);
    RestaurantResponse loginRestaurant(String email, String password);
    List<RestaurantResponse> getAllRestaurants();
    RestaurantResponse getRestaurantById(String id);
    RestaurantResponse updateRestaurant(String id, RestaurantRequest request, MultipartFile file);
    List<RestaurantResponse> getNearbyRestaurants(double lat, double lng, double radiusKm);
}
