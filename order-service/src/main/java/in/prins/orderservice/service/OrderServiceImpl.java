package in.prins.orderservice.service;

import in.prins.orderservice.entity.CartEntity;
import in.prins.orderservice.entity.OrderEntity;
import in.prins.orderservice.io.*;
import in.prins.orderservice.repository.CartRepository;
import in.prins.orderservice.repository.OrderRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class OrderServiceImpl implements OrderService {

    private final OrderRepository orderRepository;
    private final CartRepository cartRepository;

    @Override
    public OrderResponse createOrder(OrderRequest request, String userId) {
        OrderEntity newOrder = OrderEntity.builder()
                .userId(userId)
                .userAddress(request.getUserAddress())
                .amount(request.getAmount())
                .orderedItems(request.getOrderedItems())
                .email(request.getEmail())
                .phoneNumber(request.getPhoneNumber())
                .paymentStatus("pending")
                .orderStatus(request.getOrderStatus() != null ? request.getOrderStatus() : "placed")
                .restaurantId(request.getRestaurantId())
                .build();
        newOrder = orderRepository.save(newOrder);
        // Clear cart after order
        clearCart(userId);
        return convertToResponse(newOrder);
    }

    @Override
    public List<OrderResponse> getUserOrders(String userId) {
        return orderRepository.findByUserIdOrderByOrderDateDesc(userId).stream()
                .map(this::convertToResponse)
                .collect(Collectors.toList());
    }

    @Override
    public List<OrderResponse> getAllOrders() {
        return orderRepository.findAllByOrderByOrderDateDesc().stream()
                .map(this::convertToResponse)
                .collect(Collectors.toList());
    }

    @Override
    public List<OrderResponse> getOrdersByRestaurant(String restaurantId) {
        return orderRepository.findByRestaurantIdOrderByOrderDateDesc(restaurantId).stream()
                .map(this::convertToResponse)
                .collect(Collectors.toList());
    }

    @Override
    public void updateOrderStatus(String orderId, String status) {
        OrderEntity entity = orderRepository.findById(orderId)
                .orElseThrow(() -> new RuntimeException("Order not found"));
        entity.setOrderStatus(status);
        orderRepository.save(entity);
    }

    @Override
    public CartResponse addToCart(CartRequest request, String userId) {
        CartEntity cart = cartRepository.findByUserId(userId)
                .orElseGet(() -> CartEntity.builder().userId(userId).items(new HashMap<>()).build());
        Map<String, Integer> items = cart.getItems();
        items.put(request.getFoodId(), items.getOrDefault(request.getFoodId(), 0) + 1);
        cart.setItems(items);
        cart = cartRepository.save(cart);
        return convertToCartResponse(cart);
    }

    @Override
    public CartResponse getCart(String userId) {
        CartEntity cart = cartRepository.findByUserId(userId)
                .orElseGet(() -> CartEntity.builder().userId(userId).items(new HashMap<>()).build());
        return convertToCartResponse(cart);
    }

    @Override
    public void clearCart(String userId) {
        cartRepository.findByUserId(userId).ifPresent(cartRepository::delete);
    }

    @Override
    public CartResponse removeFromCart(CartRequest request, String userId) {
        CartEntity cart = cartRepository.findByUserId(userId)
                .orElseThrow(() -> new RuntimeException("Cart not found"));
        Map<String, Integer> items = cart.getItems();
        if (items.containsKey(request.getFoodId())) {
            int qty = items.get(request.getFoodId());
            if (qty > 1) {
                items.put(request.getFoodId(), qty - 1);
            } else {
                items.remove(request.getFoodId());
            }
            cart.setItems(items);
            cart = cartRepository.save(cart);
        }
        return convertToCartResponse(cart);
    }

    private OrderResponse convertToResponse(OrderEntity entity) {
        return OrderResponse.builder()
                .id(entity.getId())
                .amount(entity.getAmount())
                .userAddress(entity.getUserAddress())
                .userId(entity.getUserId())
                .paymentStatus(entity.getPaymentStatus())
                .orderStatus(entity.getOrderStatus())
                .email(entity.getEmail())
                .phoneNumber(entity.getPhoneNumber())
                .orderedItems(entity.getOrderedItems())
                .restaurantId(entity.getRestaurantId())
                .build();
    }

    private CartResponse convertToCartResponse(CartEntity entity) {
        return CartResponse.builder()
                .id(entity.getId())
                .userId(entity.getUserId())
                .items(entity.getItems())
                .build();
    }
}
