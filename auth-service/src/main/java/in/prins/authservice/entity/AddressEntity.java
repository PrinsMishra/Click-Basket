package in.prins.authservice.entity;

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
    private String userId;
    private String fullAddress;
    private String flatNumber;
    private String landmark;
    private String label;
    private String name;
    private String phoneNumber;
    private Double latitude;
    private Double longitude;
}
