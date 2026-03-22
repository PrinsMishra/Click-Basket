package in.prins.foodiesapi.service;

import in.prins.foodiesapi.io.OrderRequest;
import in.prins.foodiesapi.io.OrderResponse;

import java.util.List;
import java.util.Map;

public interface OrderService {

    OrderResponse createOrderWithPayment(OrderRequest request);

    void verifyPayment(Map<String, String> paymentData, String status);

    List<OrderResponse> getUserOrders();

    void removeOrder(String orderId);

    List<OrderResponse> getOrdersOfAllUsers();

    void updateOrderStatus(String orderId, String status);

    List<OrderResponse> getOrdersByRestaurant(String restaurantId);

}
