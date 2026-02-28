package com.bms.bms_backend.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.ArrayList;


@NoArgsConstructor
@AllArgsConstructor
@Data
public class RegisterSeatBookingDto {
    ArrayList<String> seatIds;
    String paymentId;
    String paymentSource;
}
