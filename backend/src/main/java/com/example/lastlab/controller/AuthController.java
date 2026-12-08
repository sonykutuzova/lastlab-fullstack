package com.example.lastlab.controller;

import com.example.lastlab.dto.AuthRequest;
import com.example.lastlab.dto.AuthResponse;
import com.example.lastlab.model.User;
import com.example.lastlab.security.JwtUtil;
import com.example.lastlab.service.UserService;
import jakarta.validation.Valid;
import lombok.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
public class AuthController {
    @Autowired
    private UserService userService;

    @Autowired
    private JwtUtil jwtUtil;

    @PostMapping("/register")
    public ResponseEntity<?> register(@Valid @RequestBody AuthRequest req) {
        // если пользователь уже существует
        if (userService.findByUsername(req.getUsername()).isPresent()) {
            return ResponseEntity.status(409).body("username already exists");
        }

        // создаём пользователя. внутри сервиса пароль хэшируется
        User created = userService.createUser(req.getUsername(), req.getPassword());

        // генерируем JWT и возвращаем клиенту
        String token = jwtUtil.generateToken(created.getUsername());

        return ResponseEntity.ok(new AuthResponse(token));
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@Valid @RequestBody AuthRequest req) {

        var opt = userService.findByUsername(req.getUsername());
        if (opt.isEmpty()) {
            return ResponseEntity.status(401).body("there is no such user");
        }

        User user = opt.get();
        if (!userService.checkPassword(user, req.getPassword())) {
            return ResponseEntity.status(401).body("there is no such user");
        }

        String token = jwtUtil.generateToken(user.getUsername());
        return ResponseEntity.ok(new AuthResponse(token));
    }
}
