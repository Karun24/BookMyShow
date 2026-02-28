package com.bms.bms_backend.models;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;
import java.util.List;
import java.util.UUID;

@NoArgsConstructor
@AllArgsConstructor
@Data
@Entity
@Table(name = "movies")
public class Movie {
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    private UUID id;
    private String movieName;
    @ManyToOne
    private User movieOwner;
    private double rating;
    private double totalIncome;
    private int totalTicketSold;
    private LocalDate launchDate;
    private Double movieDurationInHours;
    private String genre;
    @ManyToMany
    private List<Artist> artists;
    @ManyToOne
    private Artist director;
}
