package in.prins.restaurantservice.kafka;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class OrderEvent {
    private String orderId;
    private String userId;
    private String restaurantId;
    private String email;
    private String phoneNumber;
    private String userAddress;
    private Double amount;
    private String orderStatus;
    private String restaurantName;
    private java.time.LocalDateTime orderDate;
    private List<OrderItem> orderedItems;
}
