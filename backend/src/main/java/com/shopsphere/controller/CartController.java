package com.shopsphere.controller;

import com.shopsphere.dto.CartRequest;
import com.shopsphere.dto.CartResponse;
import com.shopsphere.service.CartService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/cart")
@RequiredArgsConstructor
public class CartController {

    private final CartService cartService;

    @PostMapping
    public String addToCart(
            @RequestBody CartRequest request) {

        return cartService.addToCart(request);
    }

    @GetMapping("/{email}")
    public List<CartResponse> getUserCart(
            @PathVariable String email) {

        return cartService.getUserCart(email);
    }
    @DeleteMapping("/{id}")
public String removeCartItem(
        @PathVariable Long id) {

    return cartService.removeCartItem(id);
}
}