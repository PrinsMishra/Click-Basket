package in.bushansirgur.foodiesapi.service;

import in.bushansirgur.foodiesapi.io.RestaurantRequest;
import in.bushansirgur.foodiesapi.io.RestaurantResponse;

import java.util.List;

public interface RestaurantService {
    RestaurantResponse registerRestaurant(RestaurantRequest request);
    RestaurantResponse loginRestaurant(String email, String password);
    List<RestaurantResponse> getAllRestaurants();
    RestaurantResponse getRestaurantById(String id);
}
