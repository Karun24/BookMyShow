package com.bms.bms_backend.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.UUID;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class SeatStatusDto {
    UUID showId;
    UUID hallId;
    String seatId; // A-10
    String seatType;
    boolean status;
    Double price;
}
