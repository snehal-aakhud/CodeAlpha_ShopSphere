package com.shopsphere.dto;

import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class CartResponse {

    private Long id;

    private String userEmail;

    private Long productId;

    private String productName;

    private String imageUrl;

    private Double price;

    private String category;

    private Integer quantity;
}