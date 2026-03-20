package in.bushansirgur.foodiesapi.controller;

import in.bushansirgur.foodiesapi.io.RestaurantRequest;
import in.bushansirgur.foodiesapi.io.RestaurantResponse;
import in.bushansirgur.foodiesapi.service.RestaurantService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.http.MediaType;
import org.springframework.web.multipart.MultipartFile;
import com.fasterxml.jackson.databind.ObjectMapper;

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

    @GetMapping("/nearby")
    public ResponseEntity<List<RestaurantResponse>> getNearby(
            @RequestParam double lat,
            @RequestParam double lng,
            @RequestParam(defaultValue = "15") double radius) {
        List<RestaurantResponse> nearby = restaurantService.getNearbyRestaurants(lat, lng, radius);
        return ResponseEntity.ok(nearby);
    }

    @GetMapping
    public ResponseEntity<List<RestaurantResponse>> getAll() {
        return ResponseEntity.ok(restaurantService.getAllRestaurants());
    }

    @GetMapping("/{id}")
    public ResponseEntity<RestaurantResponse> getById(@PathVariable String id) {
        return ResponseEntity.ok(restaurantService.getRestaurantById(id));
    }

    @PostMapping(value = "/update/{id}")
    public ResponseEntity<RestaurantResponse> update(
            @PathVariable String id, 
            @RequestPart(value = "request", required = false) String requestJson,
            @RequestPart(value = "file", required = false) MultipartFile file) throws Exception {
        RestaurantRequest request = new RestaurantRequest();
        if (requestJson != null && !requestJson.isEmpty()) {
            request = new ObjectMapper().readValue(requestJson, RestaurantRequest.class);
        }
        return ResponseEntity.ok(restaurantService.updateRestaurant(id, request, file));
    }
}
