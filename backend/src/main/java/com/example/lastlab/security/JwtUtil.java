package com.example.lastlab.security;

import io.jsonwebtoken.*;
import io.jsonwebtoken.security.Keys;
import lombok.AllArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;

import java.security.Key;
import java.util.Date;


//создание токена
//проверка токена
//извлечение юзернайм из токена
//состояние не сохраняется
//клиент получает токен после логина и отправляет его в каждом запросе

@Component
public class JwtUtil {

    private final Key key;
    private final long expMs;

    public JwtUtil(@Value("${jwt.secret}") String secret,
                   @Value("${jwt.exp-ms}") long expMs) {
        this.key = Keys.hmacShaKeyFor(secret.getBytes());
        //метод из библиотеки жвт принимает массив байтов и на его основе создаёт сикреткей
        this.expMs = expMs;
    }

    public String generateToken(String username) {
        Date now = new Date();
        Date exp = new Date(now.getTime() + expMs);

        return Jwts.builder()
                .setSubject(username)         // сохраняем username
                .setIssuedAt(now)             // дата создания
                .setExpiration(exp)           // дата истечения
                .signWith(key, SignatureAlgorithm.HS256) // подписываем секретным ключом
                .compact();                   // возвращаем как строку
    }


    public boolean validate(String token) {
        try {
            Jwts.parserBuilder()
                    .setSigningKey(key)   // указываем ключ для проверки подписи
                    .build()
                    .parseClaimsJws(token); // парсим и проверяем
            return true;
        } catch (JwtException | IllegalArgumentException e) {
            return false;
        }
    }

    public String extractUsername(String token) {
        Claims claims = Jwts.parserBuilder()//утилита расшифровывает токин (создаем)
                .setSigningKey(key)
                .build()//собирает JwtParser
                .parseClaimsJws(token)//Парсит токен
                .getBody();
        return claims.getSubject();
    }
}
