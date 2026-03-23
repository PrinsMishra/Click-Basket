package in.prins.restaurantservice.io;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class RestaurantRequest {
    private String name;
    private String email;
    private String password;
    private String address;
    private String phoneNumber;
    private String description;
    private String imageUrl;
    private String city;
    private Double rating;
    private String cuisine;
    private String vegNonVeg;
}
