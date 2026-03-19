package in.bushansirgur.foodiesapi.service;

import in.bushansirgur.foodiesapi.io.AddressRequest;
import in.bushansirgur.foodiesapi.io.AddressResponse;

import java.util.List;

public interface AddressService {

    AddressResponse saveAddress(AddressRequest request);

    List<AddressResponse> getUserAddresses();

    void deleteAddress(String addressId);

    AddressResponse updateAddress(String addressId, AddressRequest request);
}
