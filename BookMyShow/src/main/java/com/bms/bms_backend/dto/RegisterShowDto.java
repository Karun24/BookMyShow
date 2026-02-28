package com.bms.bms_backend.dto;

import com.bms.bms_backend.models.Hall;
import com.bms.bms_backend.models.Movie;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.ManyToOne;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;
import java.util.UUID;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class RegisterShowDto {
    private String showName;
    private LocalDateTime displayStartTime;
    private LocalDateTime displayEndTime;
}
