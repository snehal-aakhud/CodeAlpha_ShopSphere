package com.shopsphere.entity;

import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDateTime;

@Entity
@Table(name = "orders")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Order {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // User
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