package in.prins.restaurantservice.service;

import in.prins.restaurantservice.entity.RestaurantEntity;
import in.prins.restaurantservice.io.RestaurantRequest;
import in.prins.restaurantservice.io.RestaurantResponse;
import in.prins.restaurantservice.repository.RestaurantRepository;
import in.prins.restaurantservice.util.JwtUtil;
import lombok.RequiredArgsConstructor;
import org.springframework.data.geo.Distance;
import org.springframework.data.geo.Metrics;
import org.springframework.data.geo.Point;
import org.springframework.security.core.userdetails.User;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.util.Collections;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class RestaurantServiceImpl implements RestaurantService {

    private final RestaurantRepository restaurantRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtUtil jwtUtil;

    @Override
    public RestaurantResponse registerRestaurant(RestaurantRequest request) {
        if (restaurantRepository.findByEmail(request.getEmail()).isPresent()) {
            throw new RuntimeException("Restaurant already exists");
        }
        RestaurantEntity entity = convertToEntity(request);
        entity.setPassword(passwordEncoder.encode("12345")); // default password
        RestaurantEntity saved = restaurantRepository.save(entity);
        return convertToResponse(saved);
    }

    @Override
    public RestaurantResponse loginRestaurant(String email, String password) {
        RestaurantEntity entity = restaurantRepository.findByEmail(email).orElse(null);
        if (entity == null) {
            // Auto-create on first login with 12345 as per user request
            entity = RestaurantEntity.builder()
                    .email(email)
                    .name(email.split("@")[0])
                    .password(passwordEncoder.encode("12345"))
                    .build();
            entity = restaurantRepository.save(entity);
        }

        if (passwordEncoder.matches(password, entity.getPassword())) {
            RestaurantResponse response = convertToResponse(entity);
            UserDetails userDetails = new User(entity.getEmail(), entity.getPassword(), Collections.emptyList());
            response.setToken(jwtUtil.generateToken(userDetails));
            return response;
        } else {
            throw new RuntimeException("Invalid credentials");
        }
    }

    @Override
    public List<RestaurantResponse> getAllRestaurants() {
        return restaurantRepository.findAll().stream()
                .map(this::convertToResponse)
                .collect(Collectors.toList());
    }

    @Override
    public RestaurantResponse getRestaurantById(String id) {
        return restaurantRepository.findById(id)
                .map(this::convertToResponse)
                .orElseThrow(() -> new RuntimeException("Restaurant not found"));
    }

    @Override
    public RestaurantResponse updateRestaurant(String id, RestaurantRequest request, MultipartFile file) {
        RestaurantEntity entity = restaurantRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Restaurant not found"));

        if (file != null && !file.isEmpty()) {
            try {
                String base64Image = java.util.Base64.getEncoder().encodeToString(file.getBytes());
                entity.setImageUrl("data:" + file.getContentType() + ";base64," + base64Image);
            } catch (java.io.IOException ex) {
                throw new RuntimeException("Error uploading files");
            }
        }
        
        // Update other fields
        if (request.getName() != null) entity.setName(request.getName());
        if (request.getAddress() != null) entity.setAddress(request.getAddress());
        if (request.getPhoneNumber() != null) entity.setPhoneNumber(request.getPhoneNumber());

        RestaurantEntity saved = restaurantRepository.save(entity);
        return convertToResponse(saved);
    }

    @Override
    public List<RestaurantResponse> getNearbyRestaurants(double lat, double lng, double radiusKm) {
        Point point = new Point(lng, lat); // longitude first
        Distance distance = new Distance(radiusKm, Metrics.KILOMETERS);
        return restaurantRepository.findByLocationNear(point, distance)
                .stream()
                .map(this::convertToResponse)
                .collect(Collectors.toList());
    }

    private RestaurantEntity convertToEntity(RestaurantRequest request) {
        return RestaurantEntity.builder()
                .name(request.getName())
                .email(request.getEmail())
                .address(request.getAddress())
                .phoneNumber(request.getPhoneNumber())
                .description(request.getDescription())
                .imageUrl(request.getImageUrl())
                .city(request.getCity())
                .rating(request.getRating())
                .cuisine(request.getCuisine())
                .vegNonVeg(request.getVegNonVeg())
                .build();
    }

    private RestaurantResponse convertToResponse(RestaurantEntity entity) {
        return RestaurantResponse.builder()
                .id(entity.getId())
                .name(entity.getName())
                .email(entity.getEmail())
                .address(entity.getAddress())
                .phoneNumber(entity.getPhoneNumber())
                .description(entity.getDescription())
                .imageUrl(entity.getImageUrl())
                .menu(entity.getMenu())
                .city(entity.getCity())
                .rating(entity.getRating())
                .cuisine(entity.getCuisine())
                .vegNonVeg(entity.getVegNonVeg())
                .build();
    }
}
