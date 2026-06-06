package com.brewbill.brewbillbackend.model;

import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name = "orders")
public class Order {

    @Id
    private long id;
    private String name;
    private int price;

    public Order() {
    }

    public Order(long id, String name, int price) {
        this.id = id;
        this.name = name;
        this.price = price;
    }

    public long getId() {
        return id;
    }

    public String getName() {
        return name;
    }

    public int getPrice() {
        return price;
    }

    public void setName(String name) {
    this.name = name;
}

public void setPrice(int price) {
    this.price = price;
}
}
