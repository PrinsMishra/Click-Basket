package in.prins.orderservice.controller;

import in.prins.orderservice.io.CartRequest;
import in.prins.orderservice.io.CartResponse;
import in.prins.orderservice.service.OrderService;
import in.prins.orderservice.util.JwtUtil;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/cart")
@RequiredArgsConstructor
public class CartController {

    private final OrderService orderService;
    private final JwtUtil jwtUtil;

    @PostMapping("/add")
    public ResponseEntity<CartResponse> addToCart(
            @RequestBody CartRequest request,
            @RequestHeader("Authorization") String authHeader) {
        String token = authHeader.substring(7);
        String userId = jwtUtil.extractUsername(token);
        return ResponseEntity.ok(orderService.addToCart(request, userId));
    }

    @GetMapping
    public ResponseEntity<CartResponse> getCart(
            @RequestHeader("Authorization") String authHeader) {
        String token = authHeader.substring(7);
        String userId = jwtUtil.extractUsername(token);
        return ResponseEntity.ok(orderService.getCart(userId));
    }

    @DeleteMapping("/clear")
    public ResponseEntity<Void> clear(
            @RequestHeader("Authorization") String authHeader) {
        String token = authHeader.substring(7);
        String userId = jwtUtil.extractUsername(token);
        orderService.clearCart(userId);
        return ResponseEntity.ok().build();
    }

    @DeleteMapping("/remove")
    public ResponseEntity<CartResponse> remove(
            @RequestBody CartRequest request,
            @RequestHeader("Authorization") String authHeader) {
        String token = authHeader.substring(7);
        String userId = jwtUtil.extractUsername(token);
        return ResponseEntity.ok(orderService.removeFromCart(request, userId));
    }
}
