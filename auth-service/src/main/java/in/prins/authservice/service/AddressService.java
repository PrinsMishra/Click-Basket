package in.prins.authservice.service;

import in.prins.authservice.io.AddressRequest;
import in.prins.authservice.io.AddressResponse;

import java.util.List;

public interface AddressService {
    AddressResponse saveAddress(String userId, AddressRequest addressRequest);
    List<AddressResponse> getUserAddresses(String userId);
    void deleteAddress(String userId, String addressId);
    AddressResponse updateAddress(String userId, String addressId, AddressRequest addressRequest);
}
