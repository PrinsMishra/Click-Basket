package in.bushansirgur.foodiesapi.entity;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

@Document(collection = "addresses")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class AddressEntity {

    @Id
    private String id;

    private String userId;       // Linked to the logged-in user (from JWT)

    private String fullAddress;  // Reverse-geocoded or typed full address

    private String flatNumber;   // Door / Flat No.

    private String landmark;     // Optional landmark

    private String label;        // "Home", "Work", "Other"

    private String name;         // Contact name for this address

    private String phoneNumber;  // Contact phone for this address

    private Double latitude;

    private Double longitude;
}
