package com.shopsphere.dto;

import lombok.Data;

@Data
public class ProductWithCategoryRequest {

    private String name;

    private String description;

    private Double price;

    private Integer stock;

    private String imageUrl;

    private Long categoryId;
}