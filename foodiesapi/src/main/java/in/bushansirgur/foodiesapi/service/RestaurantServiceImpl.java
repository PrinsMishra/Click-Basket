package in.bushansirgur.foodiesapi.service;

import in.bushansirgur.foodiesapi.entity.RestaurantEntity;
import in.bushansirgur.foodiesapi.io.RestaurantRequest;
import in.bushansirgur.foodiesapi.io.RestaurantResponse;
import in.bushansirgur.foodiesapi.repository.RestaurantRepository;
import in.bushansirgur.foodiesapi.util.JwtUtil;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.userdetails.User;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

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
        RestaurantEntity entity = convertToEntity(request);
        entity.setAddress(request.getAddress()); // Manually ensure address is set as convertToEntity doesn't use it or uses builder incorrectly
        entity.setPassword(passwordEncoder.encode(request.getPassword()));
        RestaurantEntity savedEntity = restaurantRepository.save(entity);
        RestaurantResponse response = convertToResponse(savedEntity);
        
        UserDetails userDetails = new User(savedEntity.getEmail(), savedEntity.getPassword(), Collections.emptyList());
        response.setToken(jwtUtil.generateToken(userDetails));
        return response;
    }

    @Override
    public RestaurantResponse loginRestaurant(String email, String password) {
        RestaurantEntity entity = restaurantRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("Restaurant not found"));
        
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
                .build();
    }
}
