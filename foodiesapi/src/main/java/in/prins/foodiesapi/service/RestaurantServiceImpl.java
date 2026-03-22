package in.prins.foodiesapi.service;

import in.prins.foodiesapi.entity.RestaurantEntity;
import in.prins.foodiesapi.io.RestaurantRequest;
import in.prins.foodiesapi.io.RestaurantResponse;
import in.prins.foodiesapi.repository.RestaurantRepository;
import in.prins.foodiesapi.util.JwtUtil;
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
            throw new RuntimeException("Restaurant with this email already exists");
        }
        RestaurantEntity entity = convertToEntity(request);
        // Using "12345" as the permanent default password for all new signups
        entity.setPassword(passwordEncoder.encode("12345"));
        RestaurantEntity savedEntity = restaurantRepository.save(entity);
        RestaurantResponse response = convertToResponse(savedEntity);
        UserDetails userDetails = new User(savedEntity.getEmail(), savedEntity.getPassword(), Collections.emptyList());
        response.setToken(jwtUtil.generateToken(userDetails));
        return response;
    }

    @Override
    public RestaurantResponse loginRestaurant(String email, String password) {
        RestaurantEntity entity = restaurantRepository.findByEmail(email).orElse(null);

        // If not found, auto-create (as per user request "any restaurant should be able
        // to login with 12345")
        if (entity == null) {
            entity = RestaurantEntity.builder()
                    .email(email)
                    .name(email.split("@")[0]) // Default name from email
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
                .orElse(null);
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
                throw new RuntimeException("Error uploading files: " + ex.getMessage());
            }
        }

        if (request.getName() != null)
            entity.setName(request.getName());
        if (request.getDescription() != null)
            entity.setDescription(request.getDescription());
        if (request.getImageUrl() != null)
            entity.setImageUrl(request.getImageUrl());
        if (request.getAddress() != null)
            entity.setAddress(request.getAddress());
        if (request.getPhoneNumber() != null)
            entity.setPhoneNumber(request.getPhoneNumber());
        if (request.getCity() != null)
            entity.setCity(request.getCity());

        RestaurantEntity saved = restaurantRepository.save(entity);
        return convertToResponse(saved);
    }

    @Override
    public List<RestaurantResponse> getNearbyRestaurants(double lat, double lng, double radiusKm) {
        Point point = new Point(lng, lat); // MongoDB uses [longitude, latitude]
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
