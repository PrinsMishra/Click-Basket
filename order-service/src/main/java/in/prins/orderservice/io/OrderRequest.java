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
public class OrderRequest {
    private String userAddress;
    private String addressId;
    private double amount;
    private List<OrderItem> orderedItems;
    private String email;
    private String phoneNumber;
    private String orderStatus;
    private String restaurantId;
    private String restaurantName;
    private java.time.LocalDateTime orderDate;
}
