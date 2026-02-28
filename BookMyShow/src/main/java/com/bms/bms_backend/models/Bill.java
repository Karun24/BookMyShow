package com.bms.bms_backend.models;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;
import java.util.UUID;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Entity
@Table(name = "bills")
public class Bill {
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    UUID id;
    @ManyToOne
    private User customer;
    @ManyToOne
    private Theater theater;
    @OneToMany
    private List<SeatBooking> seatBookings;
    private Double totalPrice;
    private String paymentSource;
    private String paymentId;
}
