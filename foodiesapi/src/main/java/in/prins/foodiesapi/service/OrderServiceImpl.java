package in.prins.foodiesapi.service;

import in.prins.foodiesapi.entity.AddressEntity;
import in.prins.foodiesapi.entity.OrderEntity;
import in.prins.foodiesapi.io.OrderRequest;
import in.prins.foodiesapi.io.OrderResponse;
import in.prins.foodiesapi.repository.AddressRepository;
import in.prins.foodiesapi.repository.CartRespository;
import in.prins.foodiesapi.repository.OrderRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Service
public class OrderServiceImpl implements OrderService {

    @Autowired
    private OrderRepository orderRepository;
    @Autowired
    private UserService userService;
    @Autowired
    private CartRespository cartRespository;
    @Autowired
    private AddressRepository addressRepository;

    @Override
    public OrderResponse createOrderWithPayment(OrderRequest request) {
        OrderEntity newOrder = convertToEntity(request);
        String loggedInUserId = userService.findByUserId();
        newOrder.setUserId(loggedInUserId);

        // If a saved addressId is provided, resolve and embed address snapshot into order
        if (request.getAddressId() != null && !request.getAddressId().isEmpty()) {
            AddressEntity savedAddress = addressRepository.findById(request.getAddressId())
                    .orElseThrow(() -> new RuntimeException("Address not found: " + request.getAddressId()));
            newOrder.setAddressId(savedAddress.getId());
            newOrder.setUserAddress(savedAddress.getFlatNumber() + ", " + savedAddress.getFullAddress());
            newOrder.setPhoneNumber(savedAddress.getPhoneNumber());
        }

        newOrder.setPaymentStatus("pending");
        newOrder = orderRepository.save(newOrder);
        return convertToResponse(newOrder);
    }

    @Override
    public void verifyPayment(Map<String, String> paymentData, String status) {
        // Method kept for interface compatibility but logic removed as Razorpay is no longer used
        throw new UnsupportedOperationException("Payment verification is disabled");
    }

    @Override
    public List<OrderResponse> getUserOrders() {
        String loggedInUserId = userService.findByUserId();
        List<OrderEntity> list = orderRepository.findByUserId(loggedInUserId);
        return list.stream().map(this::convertToResponse).collect(Collectors.toList());
    }

    @Override
    public void removeOrder(String orderId) {
        orderRepository.deleteById(orderId);
    }

    @Override
    public List<OrderResponse> getOrdersOfAllUsers() {
        List<OrderEntity> list = orderRepository.findAll();
        return list.stream().map(this::convertToResponse).collect(Collectors.toList());
    }

    @Override
    public List<OrderResponse> getOrdersByRestaurant(String restaurantId) {
        List<OrderEntity> list = orderRepository.findByRestaurantId(restaurantId);
        return list.stream().map(this::convertToResponse).collect(Collectors.toList());
    }

    @Override
    public void updateOrderStatus(String orderId, String status) {
        OrderEntity entity = orderRepository.findById(orderId)
                .orElseThrow(() -> new RuntimeException("Order not found"));
        entity.setOrderStatus(status);
        orderRepository.save(entity);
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

    private OrderEntity convertToEntity(OrderRequest request) {
        return OrderEntity.builder()
                .userAddress(request.getUserAddress())
                .addressId(request.getAddressId())
                .amount(request.getAmount())
                .orderedItems(request.getOrderedItems())
                .email(request.getEmail())
                .phoneNumber(request.getPhoneNumber())
                .orderStatus(request.getOrderStatus())
                .restaurantId(request.getRestaurantId())
                .build();
    }
}
