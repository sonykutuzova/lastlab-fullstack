package com.example.lastlab.dto;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import java.time.LocalTime;

@NoArgsConstructor
@AllArgsConstructor
@Getter
@Setter
public class PointResponse {
    private Long id;
    private double x;
    private double y;
    private double r;
    private boolean hit;
    private LocalTime submitTime;
    private long processTimeMs;
}
