package com.bms.bms_backend.models;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.UUID;

@AllArgsConstructor
@NoArgsConstructor
@Data
@Entity
@Table(name = "theaters")
public class Theater {
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    private UUID id;
    private String theaterName;
    private String address;
    private int pincode;
    private String city;
    private String country;
    private String state;
    @ManyToOne
    private User theaterOwner;
}
