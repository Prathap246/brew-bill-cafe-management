package com.brewbill.brewbillbackend.repository;

import com.brewbill.brewbillbackend.model.Order;
import org.springframework.data.jpa.repository.JpaRepository;

public interface OrderRepository extends JpaRepository<Order, Long> {

}
