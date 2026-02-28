package com.bms.bms_backend.dto;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.UUID;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class RegisterShowPriceMappingDto {
    private UUID showId;
    private UUID hallId;
    private UUID hallRowMappingId;
    private Double price;
}
