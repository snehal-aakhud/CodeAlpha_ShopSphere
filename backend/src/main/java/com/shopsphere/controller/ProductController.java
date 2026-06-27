package com.shopsphere.controller;

import com.shopsphere.dto.ProductRequest;
import com.shopsphere.service.ProductService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;
import com.shopsphere.dto.ProductResponse;
import java.util.List;
import com.shopsphere.dto.UpdateProductRequest;
import com.shopsphere.entity.Product;
@RestController
@RequestMapping("/api/products")
@RequiredArgsConstructor
public class ProductController {

    private final ProductService productService;

    @PostMapping
    public String addProduct(
            @RequestBody ProductRequest request) {

        return productService.addProduct(request);
    }
        @GetMapping
    public List<ProductResponse> getAllProducts() {

        return productService.getAllProducts();
    }
    @GetMapping("/{id}")
public ProductResponse getProductById(
        @PathVariable Long id) {

    return productService.getProductById(id);
} 
        @PutMapping("/{id}")
public String updateProduct(
        @PathVariable Long id,
        @RequestBody UpdateProductRequest request) {

    return productService.updateProduct(id, request);
}
@DeleteMapping("/{id}")
public String deleteProduct(
        @PathVariable Long id) {

    return productService.deleteProduct(id);
}
@GetMapping("/category/{category}")
public List<Product> getProductsByCategory(
        @PathVariable String category) {

    return productService
            .getProductsByCategory(category);
}
}