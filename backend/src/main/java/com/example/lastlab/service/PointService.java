package com.example.lastlab.service;

import com.example.lastlab.model.Point;
import com.example.lastlab.model.User;
import com.example.lastlab.repository.PointRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;


import java.time.LocalTime;
import java.util.List;


@Service
@Slf4j
public class PointService {

    @Autowired
    private PointRepository pointRepository;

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
        return pointRepository.findAllByUserOrderBySubmitTimeDesc(user);

    }



    private boolean isInsideArea(Double x, Double y, Double r) {
        if (x >= 0 && x <= r / 2 && y >= 0 && y <= r) {
            return true;
        }
        if (x <= 0 && x >= -r/2 && y >= 0 && y <= r && y <= 2 * (x + r/2)) {
            return true;
        }
        if (x >= 0 && y <= 0 && (x*x + y*y <= (r/2)*(r/2))) {
            return true;
        }
        return false;
    }
}
