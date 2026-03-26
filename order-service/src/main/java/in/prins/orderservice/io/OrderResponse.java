package in.prins.orderservice.io;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class OrderResponse {
    private String id;
    private double amount;
    private String userAddress;
    private String userId;
    private String paymentStatus;
    private String orderStatus;
    private String email;
    private String phoneNumber;
    private List<OrderItem> orderedItems;
    private String restaurantId;
    private String restaurantName;
    private java.time.LocalDateTime orderDate;
}
