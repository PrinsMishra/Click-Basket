package in.bushansirgur.foodiesapi.controller;

import in.bushansirgur.foodiesapi.io.AddressRequest;
import in.bushansirgur.foodiesapi.io.AddressResponse;
import in.bushansirgur.foodiesapi.service.AddressService;
import lombok.AllArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/addresses")
@CrossOrigin(origins = "http://localhost:5173", maxAge = 3600) // Allow Vite dev server
@AllArgsConstructor
public class AddressController {

    private final AddressService addressService;

    // Save a new address
    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public AddressResponse saveAddress(@RequestBody AddressRequest request) {
        return addressService.saveAddress(request);
    }

    // Get all saved addresses for the logged-in user
    @GetMapping
    public List<AddressResponse> getUserAddresses() {
        return addressService.getUserAddresses();
    }

    // Delete a saved address by ID
    @DeleteMapping("/{addressId}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deleteAddress(@PathVariable String addressId) {
        addressService.deleteAddress(addressId);
    }

    // Update an existing address
    @PutMapping("/{addressId}")
    public AddressResponse updateAddress(
            @PathVariable String addressId,
            @RequestBody AddressRequest request) {
        return addressService.updateAddress(addressId, request);
    }
}
