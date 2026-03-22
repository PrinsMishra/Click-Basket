package in.prins.foodiesapi.service;

import in.prins.foodiesapi.entity.RestaurantEntity;
import in.prins.foodiesapi.entity.UserEntity;
import in.prins.foodiesapi.repository.RestaurantRepository;
import in.prins.foodiesapi.repository.UserRepository;
import lombok.AllArgsConstructor;
import org.springframework.security.core.userdetails.User;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

import java.util.Collections;
import java.util.Optional;

@Service
@AllArgsConstructor
public class AppUserDetailsService implements UserDetailsService {

    private final UserRepository userRepository;
    private final RestaurantRepository restaurantRepository;

    @Override
    public UserDetails loadUserByUsername(String email) throws UsernameNotFoundException {
        // Try searching in UserRepository first
        Optional<UserEntity> userOpt = userRepository.findByEmail(email);
        if (userOpt.isPresent()) {
            UserEntity user = userOpt.get();
            return new User(user.getEmail(), user.getPassword(), Collections.emptyList());
        }

        // Then try searching in RestaurantRepository
        Optional<RestaurantEntity> restaurantOpt = restaurantRepository.findByEmail(email);
        if (restaurantOpt.isPresent()) {
            RestaurantEntity restaurant = restaurantOpt.get();
            return new User(restaurant.getEmail(), restaurant.getPassword(), Collections.emptyList());
        }

        throw new UsernameNotFoundException("User/Restaurant not found with email: " + email);
    }
}
