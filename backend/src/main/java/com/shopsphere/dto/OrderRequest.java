package com.shopsphere.dto;

import lombok.Data;

@Data
public class OrderRequest {

    private String userEmail;

    private Long productId;

    private String productName;

    private String productImage;

    private Double price;

    private Integer quantity;

    private Double totalAmount;

    private String paymentMethod;
}