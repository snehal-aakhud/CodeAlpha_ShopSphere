package com.shopsphere.service;

import com.shopsphere.dto.OrderRequest;
import com.shopsphere.entity.Cart;
import com.shopsphere.entity.Order;
import com.shopsphere.entity.Product;
import com.shopsphere.repository.CartRepository;
import com.shopsphere.repository.OrderRepository;
import com.shopsphere.repository.ProductRepository;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import com.shopsphere.dto.OrderResponse;
import java.util.List;
@Service
@RequiredArgsConstructor
public class OrderService {

    private final OrderRepository orderRepository;
        private final CartRepository cartRepository;

private final ProductRepository productRepository;
  public String placeOrder(String email) {

    List<Cart> cartItems = cartRepository.findByUserEmail(email);

    if (cartItems.isEmpty()) {
        return "Cart Empty";
    }

    for (Cart cart : cartItems) {

        Product product = productRepository
                .findById(cart.getProductId())
                .orElse(null);

        if (product == null) {
            continue;
        }

        Order order = Order.builder()
                .userEmail(email)

                .productId(product.getId())
                .productName(product.getName())
                .productImage(product.getImageUrl())
                .price(product.getPrice())
                .quantity(cart.getQuantity())

                .totalAmount(
                        product.getPrice() * cart.getQuantity()
                )

                .paymentMethod("Cash On Delivery")

                .status("Processing")

                .orderDate(LocalDateTime.now())

                .estimatedDelivery(
                        LocalDateTime.now().plusDays(3)
                )

                .build();

        orderRepository.save(order);
    }

    cartRepository.deleteAll(cartItems);

    return "Order Placed Successfully";
}
   public List<OrderResponse> getAllOrders() {

    return orderRepository.findAll()
            .stream()
            .map(order -> OrderResponse.builder()

                    .id(order.getId())
                    .userEmail(order.getUserEmail())

                    .productId(order.getProductId())
                    .productName(order.getProductName())
                    .productImage(order.getProductImage())
                    .price(order.getPrice())
                    .quantity(order.getQuantity())

                    .totalAmount(order.getTotalAmount())
                    .paymentMethod(order.getPaymentMethod())

                    .status(order.getStatus())

                    .orderDate(order.getOrderDate())
                    .estimatedDelivery(order.getEstimatedDelivery())

                    .build())

            .toList();
}
public List<OrderResponse> getOrdersByUser(String email) {

    return orderRepository.findByUserEmail(email)
            .stream()
            .map(order -> OrderResponse.builder()

                    .id(order.getId())
                    .userEmail(order.getUserEmail())

                    .productId(order.getProductId())
                    .productName(order.getProductName())
                    .productImage(order.getProductImage())
                    .price(order.getPrice())
                    .quantity(order.getQuantity())

                    .totalAmount(order.getTotalAmount())
                    .paymentMethod(order.getPaymentMethod())

                    .status(order.getStatus())

                    .orderDate(order.getOrderDate())
                    .estimatedDelivery(order.getEstimatedDelivery())

                    .build())

            .toList();
}
}