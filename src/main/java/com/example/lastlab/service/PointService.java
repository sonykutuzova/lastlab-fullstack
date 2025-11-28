package com.example.lastlab.service;

import com.example.lastlab.model.Point;
import com.example.lastlab.model.User;
import com.example.lastlab.repository.PointRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;


import java.time.LocalTime;
import java.util.List;


@Service
@RequiredArgsConstructor
@Slf4j
public class PointService {

    private final PointRepository pointRepository;

    public Point submitPoint(User user, Double x, Double y, Double r) {
        long start = System.nanoTime();

        Point point = new Point();
        point.setX(x);
        point.setY(y);
        point.setR(r);
        point.setUser(user);

        point.setHit(isInsideArea(x, y, r));

        point.setSubmitTime(LocalTime.now());
        point.setProcessTimeMs((System.nanoTime() - start) / 1_000L); // наносекунды
        return pointRepository.save(point);
    }

    //все точки для пользователя
    public List<Point> listForUser(User user) {
        //return user.getPoints();
        return pointRepository.findAllByUser(user);

    }

    private boolean isInsideArea(Double x, Double y, Double r) {
        return x*x + y*y <= r*r;
    }
}
