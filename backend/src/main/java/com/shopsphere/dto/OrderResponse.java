package com.shopsphere.dto;

import lombok.Builder;
import lombok.Data;

import java.time.LocalDateTime;

@Data
@Builder
public class OrderResponse {

    private Long id;

    private String userEmail;

    // Product Details
    private Long productId;

    private String productName;

    private String productImage;

    private Double price;

    private Integer quantity;

    // Order Details
    private Double totalAmount;

    private String paymentMethod;

    private String status;

    private LocalDateTime orderDate;

    private LocalDateTime estimatedDelivery;
}