package in.prins.authservice.controller;

import in.prins.authservice.entity.UserEntity;
import in.prins.authservice.io.AddressRequest;
import in.prins.authservice.io.AddressResponse;
import in.prins.authservice.repository.UserRepository;
import in.prins.authservice.service.AddressService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import java.security.Principal;
import java.util.List;

@RestController
@RequestMapping("/api/addresses")
@RequiredArgsConstructor
public class AddressController {

    private final AddressService addressService;
    private final UserRepository userRepository;

    private String getUserId(Principal principal) {
        UserEntity user = userRepository.findByEmail(principal.getName())
                .orElseThrow(() -> new RuntimeException("User not found"));
        return user.getId();
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public AddressResponse saveAddress(@RequestBody AddressRequest request, Principal principal) {
        return addressService.saveAddress(getUserId(principal), request);
    }

    @GetMapping
    public List<AddressResponse> getUserAddresses(Principal principal) {
        return addressService.getUserAddresses(getUserId(principal));
    }

    @DeleteMapping("/{addressId}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deleteAddress(@PathVariable String addressId, Principal principal) {
        addressService.deleteAddress(getUserId(principal), addressId);
    }

    @PutMapping("/{addressId}")
    public AddressResponse updateAddress(@PathVariable String addressId, @RequestBody AddressRequest request, Principal principal) {
        return addressService.updateAddress(getUserId(principal), addressId, request);
    }
}
