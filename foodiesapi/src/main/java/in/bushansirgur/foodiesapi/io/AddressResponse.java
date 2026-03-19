package in.bushansirgur.foodiesapi.io;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class AddressResponse {

    private String id;

    private String userId;

    private String fullAddress;

    private String flatNumber;

    private String landmark;

    private String label;       // "Home", "Work", "Other"

    private String name;

    private String phoneNumber;

    private Double latitude;

    private Double longitude;
}
