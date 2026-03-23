package in.prins.authservice.service;

import in.prins.authservice.entity.AddressEntity;
import in.prins.authservice.io.AddressRequest;
import in.prins.authservice.io.AddressResponse;
import in.prins.authservice.repository.AddressRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class AddressServiceImpl implements AddressService {

    private final AddressRepository addressRepository;

    @Override
    public AddressResponse saveAddress(String userId, AddressRequest request) {
        AddressEntity address = AddressEntity.builder()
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

        address = addressRepository.save(address);
        return mapToResponse(address);
    }

    @Override
    public List<AddressResponse> getUserAddresses(String userId) {
        return addressRepository.findByUserId(userId).stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    @Override
    public void deleteAddress(String userId, String addressId) {
        AddressEntity address = addressRepository.findById(addressId)
                .orElseThrow(() -> new RuntimeException("Address not found"));

        if (!address.getUserId().equals(userId)) {
            throw new RuntimeException("Unauthorized");
        }

        addressRepository.delete(address);
    }

    @Override
    public AddressResponse updateAddress(String userId, String addressId, AddressRequest request) {
        AddressEntity address = addressRepository.findById(addressId)
                .orElseThrow(() -> new RuntimeException("Address not found"));

        if (!address.getUserId().equals(userId)) {
            throw new RuntimeException("Unauthorized");
        }

        address.setFullAddress(request.getFullAddress());
        address.setFlatNumber(request.getFlatNumber());
        address.setLandmark(request.getLandmark());
        address.setLabel(request.getLabel());
        address.setName(request.getName());
        address.setPhoneNumber(request.getPhoneNumber());
        address.setLatitude(request.getLatitude());
        address.setLongitude(request.getLongitude());

        address = addressRepository.save(address);
        return mapToResponse(address);
    }

    private AddressResponse mapToResponse(AddressEntity address) {
        return AddressResponse.builder()
                .id(address.getId())
                .fullAddress(address.getFullAddress())
                .flatNumber(address.getFlatNumber())
                .landmark(address.getLandmark())
                .label(address.getLabel())
                .name(address.getName())
                .phoneNumber(address.getPhoneNumber())
                .latitude(address.getLatitude())
                .longitude(address.getLongitude())
                .build();
    }
}
