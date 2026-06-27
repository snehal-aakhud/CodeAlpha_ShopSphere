package com.shopsphere.dto;

import lombok.Data;

@Data
public class UpdateProductRequest {

    private String name;

    private String description;

    private Double price;

    private Integer stock;

    private String imageUrl;

    private String category;

    private Boolean active;
}