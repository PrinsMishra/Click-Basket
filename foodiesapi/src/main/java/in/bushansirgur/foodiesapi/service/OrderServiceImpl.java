package in.bushansirgur.foodiesapi.service;

import com.razorpay.Order;
import com.razorpay.RazorpayClient;
import com.razorpay.RazorpayException;
import in.bushansirgur.foodiesapi.entity.AddressEntity;
import in.bushansirgur.foodiesapi.entity.OrderEntity;
import in.bushansirgur.foodiesapi.io.OrderRequest;
import in.bushansirgur.foodiesapi.io.OrderResponse;
import in.bushansirgur.foodiesapi.repository.AddressRepository;
import in.bushansirgur.foodiesapi.repository.CartRespository;
import in.bushansirgur.foodiesapi.repository.OrderRepository;
import org.json.JSONObject;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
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

    @Value("${razorpay_key}")
    private String RAZORPAY_KEY;
    @Value("${razorpay_secret}")
    private String RAZORPAY_SECRET;

    @Override
    public OrderResponse createOrderWithPayment(OrderRequest request) throws RazorpayException {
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

        try {
            if (RAZORPAY_KEY.equals("dummy_razorpay_key")) {
                throw new RazorpayException("Dummy key detected");
            }
            //create razorpay payment order
            RazorpayClient razorpayClient = new RazorpayClient(RAZORPAY_KEY, RAZORPAY_SECRET);
            JSONObject orderRequest = new JSONObject();
            orderRequest.put("amount", newOrder.getAmount() * 100);
            orderRequest.put("currency", "INR");
            orderRequest.put("payment_capture", 1);
            
            Order razorpayOrder = razorpayClient.orders.create(orderRequest);
            newOrder.setRazorpayOrderId(razorpayOrder.get("id"));
        } catch (Exception e) {
            System.err.println("Skipping Razorpay order creation due to invalid config: " + e.getMessage());
            newOrder.setRazorpayOrderId("mock_order_" + System.currentTimeMillis());
        }

        newOrder = orderRepository.save(newOrder);
        return convertToResponse(newOrder);
    }

    @Override
    public void verifyPayment(Map<String, String> paymentData, String status) {
        String razorpayOrderId = paymentData.get("razorpay_order_id");
        OrderEntity existingOrder = orderRepository.findByRazorpayOrderId(razorpayOrderId)
                .orElseThrow(() -> new RuntimeException("Order not found"));
        existingOrder.setPaymentStatus(status);
        existingOrder.setRazorpaySignature(paymentData.get("razorpay_signature"));
        existingOrder.setRazorpayPaymentId(paymentData.get("razorpay_payment_id"));
        orderRepository.save(existingOrder);
        if ("paid".equalsIgnoreCase(status)) {
            cartRespository.deleteByUserId(existingOrder.getUserId());
        }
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
                .razorpayOrderId(entity.getRazorpayOrderId())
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
