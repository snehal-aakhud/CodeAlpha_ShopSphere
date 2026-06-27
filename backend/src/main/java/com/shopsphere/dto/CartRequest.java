package com.shopsphere.dto;

import lombok.Data;

@Data
public class CartRequest {

    private String userEmail;

    private Long productId;

    private Integer quantity;
}