package com.shopsphere.service;
import com.shopsphere.entity.Product;
import com.shopsphere.repository.ProductRepository;

import com.shopsphere.dto.CartRequest;
import com.shopsphere.entity.Cart;
import com.shopsphere.repository.CartRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import com.shopsphere.dto.CartResponse;
import java.util.List;
@Service
@RequiredArgsConstructor
public class CartService {

    private final CartRepository cartRepository;
        private final ProductRepository productRepository;
    public String addToCart(CartRequest request) {

        Cart cart = Cart.builder()
                .userEmail(request.getUserEmail())
                .productId(request.getProductId())
                .quantity(request.getQuantity())
                .build();

        cartRepository.save(cart);

        return "Product Added To Cart";
    }
   public List<CartResponse> getUserCart(String userEmail) {

    return cartRepository.findByUserEmail(userEmail)
            .stream()
            .map(cart -> {

                Product product =
                        productRepository
                                .findById(cart.getProductId())
                                .orElse(null);

                return CartResponse.builder()
                        .id(cart.getId())
                        .userEmail(cart.getUserEmail())
                        .productId(cart.getProductId())
                        .productName(
                                product != null ?
                                        product.getName() : ""
                        )
                        .imageUrl(
                                product != null ?
                                        product.getImageUrl() : ""
                        )
                        .price(
                                product != null ?
                                        product.getPrice() : 0.0
                        )
                        .category(
                                product != null ?
                                        product.getCategory() : ""
                        )
                        .quantity(cart.getQuantity())
                        .build();
            })
            .toList();
}
public String removeCartItem(Long id) {

    cartRepository.deleteById(id);

    return "Cart Item Removed";
}
}