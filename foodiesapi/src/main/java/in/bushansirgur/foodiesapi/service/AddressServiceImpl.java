package in.bushansirgur.foodiesapi.service;

import in.bushansirgur.foodiesapi.entity.AddressEntity;
import in.bushansirgur.foodiesapi.io.AddressRequest;
import in.bushansirgur.foodiesapi.io.AddressResponse;
import in.bushansirgur.foodiesapi.repository.AddressRepository;
import org.springframework.beans.factory.annotation.Autowired;
import lombok.AllArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
@AllArgsConstructor
public class AddressServiceImpl implements AddressService {

    private final AddressRepository addressRepository;
    private final UserService userService;

    @Override
    public AddressResponse saveAddress(AddressRequest request) {
        try {
            // Get logged-in user's ID from JWT context
            String userId = userService.findByUserId();
            System.out.println("DEBUG: Saving address for user: " + userId);

            AddressEntity entity = AddressEntity.builder()
                    .userId(userId)
                    .fullAddress(request.getFullAddress())
                    .flatNumber(request.getFlatNumber())
                    .landmark(request.getLandmark())
                    .label(request.getLabel())
                    .name(request.getName())
                    .phoneNumber(request.getPhoneNumber())
                    .latitude(request.getLatitude())
                    .longitude(request.getLongitude())
                    .build();

            AddressEntity saved = addressRepository.save(entity);
            System.out.println("DEBUG: Address saved with ID: " + saved.getId());
            return convertToResponse(saved);
        } catch (Exception e) {
            System.err.println("CRITICAL ERROR in saveAddress: " + e.getMessage());
            e.printStackTrace();
            throw new RuntimeException("Error saving address: " + e.getMessage());
        }
    }

    @Override
    public List<AddressResponse> getUserAddresses() {
        String userId = userService.findByUserId();
        List<AddressEntity> addresses = addressRepository.findByUserId(userId);
        return addresses.stream()
                .map(this::convertToResponse)
                .collect(Collectors.toList());
    }

    @Override
    public void deleteAddress(String addressId) {
        addressRepository.deleteById(addressId);
    }

    @Override
    public AddressResponse updateAddress(String addressId, AddressRequest request) {
        AddressEntity existing = addressRepository.findById(addressId)
                .orElseThrow(() -> new RuntimeException("Address not found with id: " + addressId));

        existing.setFullAddress(request.getFullAddress());
        existing.setFlatNumber(request.getFlatNumber());
        existing.setLandmark(request.getLandmark());
        existing.setLabel(request.getLabel());
        existing.setName(request.getName());
        existing.setPhoneNumber(request.getPhoneNumber());
        existing.setLatitude(request.getLatitude());
        existing.setLongitude(request.getLongitude());

        AddressEntity updated = addressRepository.save(existing);
        return convertToResponse(updated);
    }

    private AddressResponse convertToResponse(AddressEntity entity) {
        return AddressResponse.builder()
                .id(entity.getId())
                .userId(entity.getUserId())
                .fullAddress(entity.getFullAddress())
                .flatNumber(entity.getFlatNumber())
                .landmark(entity.getLandmark())
                .label(entity.getLabel())
                .name(entity.getName())
                .phoneNumber(entity.getPhoneNumber())
                .latitude(entity.getLatitude())
                .longitude(entity.getLongitude())
                .build();
    }
}
