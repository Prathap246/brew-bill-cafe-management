package com.brewbill.brewbillbackend.controller;

import com.brewbill.brewbillbackend.model.Order;
import com.brewbill.brewbillbackend.service.OrderService;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.bind.annotation.CrossOrigin;

import java.util.List;

@CrossOrigin("*")
@RestController
public class OrderController {

    private final OrderService orderService;



    public OrderController(OrderService orderService) {

        this.orderService = orderService;
    }



    @GetMapping("/orders")
    public List<Order> getOrders() {

        return orderService.getOrders();
    }



    @PostMapping("/orders")
    public String addOrder(@RequestBody Order order) {

        orderService.addOrder(order);

        return "Order Added Successfully!";
    }

    @DeleteMapping("/orders/{id}")
     public String deleteOrder(@PathVariable long id) {

        orderService.deleteOrder(id);

    return "Order Deleted Successfully!";
   }

   @PutMapping("/orders/{id}")
public String updateOrder(
        @PathVariable long id,
        @RequestBody Order order
) {

    orderService.updateOrder(id, order);

    return "Order Updated Successfully!";
}

}