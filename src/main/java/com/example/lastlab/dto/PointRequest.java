package com.example.lastlab.dto;

import jakarta.validation.constraints.DecimalMax;
import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@NoArgsConstructor
@AllArgsConstructor
@Getter
@Setter
public class PointRequest {

    @NotNull(message = "X cannot be null")
    @DecimalMin(value = "-5.0", message = "X must be >= -5")
    @DecimalMax(value = "3.0", message = "X must be <= 3")
    private Double x;

    @NotNull(message = "Y cannot be null")
    @DecimalMin(value = "-5.0", message = "Y must be >= -5")
    @DecimalMax(value = "3.0", message = "Y must be <= 3")
    private Double y;

    @NotNull(message = "R cannot be null")
    @DecimalMin(value = "-5.0", message = "R must be >= -5")
    @DecimalMax(value = "3.0", message = "R must be <= 3")
    private Double r;
}
