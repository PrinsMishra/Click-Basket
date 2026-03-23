package in.prins.authservice.controller;

import in.prins.authservice.io.AuthenticationRequest;
import in.prins.authservice.io.UserRequest;
import in.prins.authservice.io.UserResponse;
import in.prins.authservice.service.UserService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
public class AuthController {

    private final UserService userService;

    @PostMapping("/register")
    public ResponseEntity<UserResponse> register(@RequestBody UserRequest request) {
        return new ResponseEntity<>(userService.registerUser(request), HttpStatus.CREATED);
    }

    @PostMapping("/login")
    public ResponseEntity<UserResponse> login(@RequestBody AuthenticationRequest request) {
        return new ResponseEntity<>(userService.loginUser(request.getEmail(), request.getPassword()), HttpStatus.OK);
    }
}
