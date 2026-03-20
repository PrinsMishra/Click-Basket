package in.bushansirgur.foodiesapi.io;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class RestaurantResponse {
    private String id;
    private String name;
    private String email;
    private String address;
    private String phoneNumber;
    private String description;
    private String imageUrl;
    private String token;
}
