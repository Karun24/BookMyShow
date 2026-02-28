package com.bms.bms_backend.models;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.UUID;
import java.util.concurrent.Callable;

@NoArgsConstructor
@AllArgsConstructor
@Data
@Table(name = "seatbookings")
@Entity
public class SeatBooking {
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    private UUID id;
    @ManyToOne
    private User user;
    @ManyToOne
    private Show show;
    private String seatId;
    @Column(unique = true)
    private String ticketId;
}
