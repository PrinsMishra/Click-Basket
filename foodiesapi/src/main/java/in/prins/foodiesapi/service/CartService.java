package in.prins.foodiesapi.service;

import in.prins.foodiesapi.io.CartRequest;
import in.prins.foodiesapi.io.CartResponse;

public interface CartService {

    CartResponse addToCart(CartRequest request);

    CartResponse getCart();

    void clearCart();

    CartResponse removeFromCart(CartRequest cartRequest);
}
