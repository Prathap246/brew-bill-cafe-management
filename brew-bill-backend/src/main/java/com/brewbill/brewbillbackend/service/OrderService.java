package com.brewbill.brewbillbackend.service;

import com.brewbill.brewbillbackend.model.Order;
import com.brewbill.brewbillbackend.repository.OrderRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class OrderService {

    private final OrderRepository orderRepository;

    public OrderService(OrderRepository orderRepository) {
        this.orderRepository = orderRepository;
    }

    public List<Order> getOrders() {
        return orderRepository.findAll();
    }

    public void addOrder(Order order) {
        orderRepository.save(order);
    }

    public void deleteOrder(long id) {
         orderRepository.deleteById(id);
    }

    public void updateOrder(long id, Order updatedOrder) {

    Order existingOrder = orderRepository.findById(id)
            .orElseThrow();

    existingOrder.setName(updatedOrder.getName());

    existingOrder.setPrice(updatedOrder.getPrice());

    orderRepository.save(existingOrder);
}

}