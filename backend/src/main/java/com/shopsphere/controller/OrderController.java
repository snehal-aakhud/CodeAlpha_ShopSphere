package com.shopsphere.controller;

import com.shopsphere.dto.OrderRequest;
import com.shopsphere.dto.OrderResponse;
import com.shopsphere.service.OrderService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/orders")
@RequiredArgsConstructor
public class OrderController {

    private final OrderService orderService;

   @PostMapping("/place/{email}")
public String placeOrder(
        @PathVariable String email){

    return orderService.placeOrder(email);
}

    @GetMapping
    public List<OrderResponse> getAllOrders() {

        return orderService.getAllOrders();
    }

    @GetMapping("/user/{email}")
    public List<OrderResponse> getOrdersByUser(
            @PathVariable String email) {

        return orderService.getOrdersByUser(email);
    }
}