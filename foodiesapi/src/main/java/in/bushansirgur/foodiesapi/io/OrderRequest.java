package in.bushansirgur.foodiesapi.io;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class OrderRequest {
    private List<OrderItem> orderedItems;
    private String addressId;    // Optional: ID of a saved address
    private String userAddress;  // Fallback if addressId is not provided
    private double amount;
    private String email;
    private String phoneNumber;
    private String orderStatus;
    private String restaurantId;

}
