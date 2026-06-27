package com.shopsphere.service;

import com.shopsphere.dto.CategoryRequest;
import com.shopsphere.entity.Category;
import com.shopsphere.repository.CategoryRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import com.shopsphere.dto.CategoryResponse;
import java.util.List;
@Service
@RequiredArgsConstructor
public class CategoryService {

    private final CategoryRepository categoryRepository;

    public String addCategory(CategoryRequest request) {

        if (categoryRepository.existsByName(
                request.getName())) {

            return "Category Already Exists";
        }

        Category category = Category.builder()
                .name(request.getName())
                .description(request.getDescription())
                .active(true)
                .build();

        categoryRepository.save(category);

        return "Category Added Successfully";
    }
    public java.util.List<CategoryResponse> getAllCategories() {

    return categoryRepository.findAll()
            .stream()
            .map(category -> CategoryResponse.builder()
                    .id(category.getId())
                    .name(category.getName())
                    .description(category.getDescription())
                    .build())
            .toList();
}
}