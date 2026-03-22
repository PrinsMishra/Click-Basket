package in.prins.foodiesapi.service;

import in.prins.foodiesapi.io.UserRequest;
import in.prins.foodiesapi.io.UserResponse;

public interface UserService {

    UserResponse registerUser(UserRequest request);

    String findByUserId();
}
