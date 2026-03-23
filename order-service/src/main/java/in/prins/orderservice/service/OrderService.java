package in.prins.orderservice.service;

import in.prins.orderservice.io.*;
import java.util.List;

public interface OrderService {
    // Order Methods
    OrderResponse createOrder(OrderRequest request, String userId);
    List<OrderResponse> getUserOrders(String userId);
    List<OrderResponse> getAllOrders();
    List<OrderResponse> getOrdersByRestaurant(String restaurantId);
    void updateOrderStatus(String orderId, String status);

    // Cart Methods
    CartResponse addToCart(CartRequest request, String userId);
    CartResponse getCart(String userId);
    void clearCart(String userId);
    CartResponse removeFromCart(CartRequest request, String userId);
}
