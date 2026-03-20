package in.bushansirgur.foodiesapi.entity;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.geo.GeoJsonPoint;
import org.springframework.data.mongodb.core.mapping.Document;

import java.util.List;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
@Document(collection = "restaurants")
public class RestaurantEntity {
    @Id
    private String id;
    private String name;
    private String email;
    private String password; // Admin login password
    private String address;
    private String phoneNumber;
    private String description;
    private String imageUrl;
    private GeoJsonPoint location;
    private List<String> menu;
    private String city;
    private Double rating;
    private String cuisine;
    private String vegNonVeg;
}
