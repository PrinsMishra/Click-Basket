package in.prins.foodservice.controller;

import com.fasterxml.jackson.databind.ObjectMapper;
import in.prins.foodservice.io.FoodRequest;
import in.prins.foodservice.io.FoodResponse;
import in.prins.foodservice.service.FoodService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.Base64;
import java.util.List;

@RestController
@RequestMapping("/api/foods")
@RequiredArgsConstructor
public class FoodController {

    private final FoodService foodService;

    /**
     * Multipart upload from admin panel.
     * Accepts: food (JSON string part) + file (image file part).
     */
    @PostMapping(consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<FoodResponse> addFoodMultipart(
            @RequestPart("food") String foodJson,
            @RequestPart(value = "file", required = false) MultipartFile file) throws Exception {

        FoodRequest request = new ObjectMapper().readValue(foodJson, FoodRequest.class);

        if (file != null && !file.isEmpty()) {
            String base64Image = Base64.getEncoder().encodeToString(file.getBytes());
            request.setImageUrl("data:" + file.getContentType() + ";base64," + base64Image);
        }

        return new ResponseEntity<>(foodService.addFood(request), HttpStatus.CREATED);
    }

    /**
     * Plain JSON POST for programmatic/API calls.
     */
    @PostMapping(consumes = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<FoodResponse> addFoodJson(@RequestBody FoodRequest request) {
        return new ResponseEntity<>(foodService.addFood(request), HttpStatus.CREATED);
    }

    @GetMapping("/restaurant/{restaurantId}")
    public ResponseEntity<List<FoodResponse>> getByRestaurant(@PathVariable String restaurantId) {
        return ResponseEntity.ok(foodService.getFoodsByRestaurant(restaurantId));
    }

    @GetMapping("/{id}")
    public ResponseEntity<FoodResponse> getById(@PathVariable String id) {
        return ResponseEntity.ok(foodService.getFoodById(id));
    }

    @GetMapping
    public ResponseEntity<List<FoodResponse>> getAll() {
        return ResponseEntity.ok(foodService.getAllFoods());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable String id) {
        foodService.deleteFood(id);
        return ResponseEntity.ok().build();
    }
}
