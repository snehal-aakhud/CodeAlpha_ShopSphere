package com.shopsphere.service;

import com.shopsphere.dto.ProductRequest;
import com.shopsphere.dto.ProductResponse;
import com.shopsphere.dto.UpdateProductRequest;
import com.shopsphere.entity.Product;
import com.shopsphere.exception.ResourceNotFoundException;
import com.shopsphere.repository.ProductRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import com.shopsphere.exception.ResourceNotFoundException;
import java.time.LocalDateTime;
import java.util.List;

@Service
@RequiredArgsConstructor
public class ProductService {

    private final ProductRepository productRepository;

    public String addProduct(ProductRequest request) {

        Product product = Product.builder()
                .name(request.getName())
                .description(request.getDescription())
                .price(request.getPrice())
                .stock(request.getStock())
                .imageUrl(request.getImageUrl())
                .category(request.getCategory())
                .active(true)
                .createdAt(LocalDateTime.now())
                .build();

        productRepository.save(product);

        return "Product Added Successfully";
    }

    public List<ProductResponse> getAllProducts() {

        return productRepository.findAll()
                .stream()
                .map(product -> ProductResponse.builder()
                        .id(product.getId())
                        .name(product.getName())
                        .description(product.getDescription())
                        .price(product.getPrice())
                        .stock(product.getStock())
                        .imageUrl(product.getImageUrl())
                        .category(product.getCategory())
                        .build())
                .toList();
    }

    public ProductResponse getProductById(Long id) {

        Product product = productRepository.findById(id)
        .orElseThrow(() ->
                new ResourceNotFoundException(
                        "Product Not Found"));

        return ProductResponse.builder()
                .id(product.getId())
                .name(product.getName())
                .description(product.getDescription())
                .price(product.getPrice())
                .stock(product.getStock())
                .imageUrl(product.getImageUrl())
                .category(product.getCategory())
                .build();
    }

    public String updateProduct(
            Long id,
            UpdateProductRequest request) {

        Product product = productRepository.findById(id)
               .orElseThrow(() ->
        new ResourceNotFoundException("Product Not Found"));
        product.setName(request.getName());
        product.setDescription(request.getDescription());
        product.setPrice(request.getPrice());
        product.setStock(request.getStock());
        product.setImageUrl(request.getImageUrl());
        product.setCategory(request.getCategory());
        product.setActive(request.getActive());

        productRepository.save(product);

        return "Product Updated Successfully";
    }

    public String deleteProduct(Long id) {

        Product product = productRepository.findById(id)
              .orElseThrow(() ->
        new ResourceNotFoundException("Product Not Found"));

        productRepository.delete(product);

        return "Product Deleted Successfully";
    }
    public List<Product> getProductsByCategory(
        String category) {

    return productRepository
            .findByCategory(category);
}
}