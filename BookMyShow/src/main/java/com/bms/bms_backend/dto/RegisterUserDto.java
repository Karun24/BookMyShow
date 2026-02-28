package com.bms.bms_backend.dto;


import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class RegisterUserDto {
    private String userName;
    private String password;
    private String email;
    private Long phoneNumber;
    private String address;
    private int pincode;
    private String city;
    private String country;
    private String state;
    private String userType;
}
