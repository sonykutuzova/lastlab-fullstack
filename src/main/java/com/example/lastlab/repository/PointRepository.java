package com.example.lastlab.repository;

import com.example.lastlab.model.Point;
import com.example.lastlab.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

public interface PointRepository extends JpaRepository<Point, Long> {
    List<Point> findAllByUserOrderBySubmitTimeDesc(User user);

}
