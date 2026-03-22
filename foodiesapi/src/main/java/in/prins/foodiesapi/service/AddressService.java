package in.prins.foodiesapi.service;

import in.prins.foodiesapi.io.AddressRequest;
import in.prins.foodiesapi.io.AddressResponse;

import java.util.List;

public interface AddressService {

    AddressResponse saveAddress(AddressRequest request);

    List<AddressResponse> getUserAddresses();

    void deleteAddress(String addressId);

    AddressResponse updateAddress(String addressId, AddressRequest request);
}
