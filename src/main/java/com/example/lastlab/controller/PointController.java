package com.example.lastlab.controller;
import com.example.lastlab.dto.PointRequest;
import com.example.lastlab.dto.PointResponse;
import com.example.lastlab.model.Point;
import com.example.lastlab.model.User;
import com.example.lastlab.service.PointService;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import jakarta.validation.Valid;
import lombok.AllArgsConstructor;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/points")
@SecurityRequirement(name = "bearerAuth")
public class PointController {
    @Autowired
    private PointService pointService;

    @PostMapping
    public ResponseEntity<?> submitPoint(
            @AuthenticationPrincipal User user,
            @Valid @RequestBody PointRequest req
    ) {
        if (user == null) {
            return ResponseEntity.status(401).body("unauthorized");
        }


        //валидацию прописать
//        if (req.getR() <= 0) {
//            return ResponseEntity.badRequest().body("r must be > 0");
//        }

        // Сохраняем точку
        Point saved = pointService.submitPoint(user, req.getX(), req.getY(), req.getR());

        PointResponse resp = new PointResponse(
                saved.getId(),
                saved.getX(),
                saved.getY(),
                saved.getR(),
                saved.isHit(),
                saved.getSubmitTime(),
                saved.getProcessTimeMs()
        );

        return ResponseEntity.ok(resp);
    }

    @GetMapping
    public ResponseEntity<?> listPoints(@AuthenticationPrincipal User user) {
        if (user == null) {
            return ResponseEntity.status(401).body("unauthorized");
        }

        List<Point> items = pointService.listForUser(user);
        //List<Point> items = user.getPoints();

        List<PointResponse> dto = items.stream()
                .map(p -> new PointResponse(p.getId(), p.getX(), p.getY(), p.getR(), p.isHit(), p.getSubmitTime(), p.getProcessTimeMs()))
                .collect(Collectors.toList());

        return ResponseEntity.ok(dto);
    }
}
