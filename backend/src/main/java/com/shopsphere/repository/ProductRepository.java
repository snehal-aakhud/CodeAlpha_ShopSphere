package com.shopsphere.repository;
import java.util.List;
import com.shopsphere.entity.Product;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ProductRepository
        extends JpaRepository<Product, Long> {
                List<Product> findByCategory(String category);
        
                
}