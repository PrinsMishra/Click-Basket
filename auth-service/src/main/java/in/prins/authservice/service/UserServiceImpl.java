package in.prins.authservice.service;

import in.prins.authservice.entity.UserEntity;
import in.prins.authservice.io.UserRequest;
import in.prins.authservice.io.UserResponse;
import in.prins.authservice.repository.UserRepository;
import in.prins.authservice.util.JwtUtil;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.userdetails.User;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.Collections;

@Service
@RequiredArgsConstructor
public class UserServiceImpl implements UserService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtUtil jwtUtil;

    @Override
    public UserResponse registerUser(UserRequest request) {
        System.out.println("DEBUG: Starting registration for email: " + request.getEmail());
        if (userRepository.findByEmail(request.getEmail()).isPresent()) {
            System.out.println("DEBUG: Email already in use: " + request.getEmail());
            throw new RuntimeException("Email already in use");
        }
        UserEntity newUser = UserEntity.builder()
                .name(request.getName())
                .email(request.getEmail())
                .password(passwordEncoder.encode(request.getPassword()))
                .build();
        System.out.println("DEBUG: Ready to save user to MongoDB...");
        newUser = userRepository.save(newUser);
        System.out.println("DEBUG: User saved successfully with ID: " + newUser.getId());

        UserDetails userDetails = new User(newUser.getEmail(), newUser.getPassword(), Collections.emptyList());
        String token = jwtUtil.generateToken(userDetails);

        return UserResponse.builder()
                .id(newUser.getId())
                .name(newUser.getName())
                .email(newUser.getEmail())
                .token(token)
                .build();
    }

    @Override
    public UserResponse loginUser(String email, String password) {
        UserEntity user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

        if (passwordEncoder.matches(password, user.getPassword())) {
            UserDetails userDetails = new User(user.getEmail(), user.getPassword(), Collections.emptyList());
            String token = jwtUtil.generateToken(userDetails);

            return UserResponse.builder()
                    .id(user.getId())
                    .name(user.getName())
                    .email(user.getEmail())
                    .token(token)
                    .build();
        } else {
            throw new RuntimeException("Invalid credentials");
        }
    }

    @Override
    public UserResponse getProfile(String email) {
        UserEntity user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));
        return UserResponse.builder()
                .id(user.getId())
                .name(user.getName())
                .email(user.getEmail())
                .build();
    }
}
