package in.prins.authservice.service;

import in.prins.authservice.io.UserRequest;
import in.prins.authservice.io.UserResponse;

public interface UserService {
    UserResponse registerUser(UserRequest request);

    UserResponse loginUser(String email, String password);

    UserResponse getProfile(String email);
}
