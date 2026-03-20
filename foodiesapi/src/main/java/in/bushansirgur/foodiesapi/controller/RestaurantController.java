package in.bushansirgur.foodiesapi.controller;

import in.bushansirgur.foodiesapi.io.RestaurantRequest;
import in.bushansirgur.foodiesapi.io.RestaurantResponse;
import in.bushansirgur.foodiesapi.service.RestaurantService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/restaurants")
@RequiredArgsConstructor
@CrossOrigin("*")
public class RestaurantController {

    private final RestaurantService restaurantService;

    @PostMapping("/register")
    public ResponseEntity<RestaurantResponse> register(@RequestBody RestaurantRequest request) {
        return new ResponseEntity<>(restaurantService.registerRestaurant(request), HttpStatus.CREATED);
    }

    @PostMapping("/login")
    public ResponseEntity<RestaurantResponse> login(@RequestBody RestaurantRequest request) {
        return ResponseEntity.ok(restaurantService.loginRestaurant(request.getEmail(), request.getPassword()));
    }

    @GetMapping
    public ResponseEntity<List<RestaurantResponse>> getAll() {
        return ResponseEntity.ok(restaurantService.getAllRestaurants());
    }

    @GetMapping("/{id}")
    public ResponseEntity<RestaurantResponse> getById(@PathVariable String id) {
        return ResponseEntity.ok(restaurantService.getRestaurantById(id));
    }
}
