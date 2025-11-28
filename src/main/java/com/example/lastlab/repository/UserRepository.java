package com.example.lastlab.repository;

import com.example.lastlab.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;
//если это интерфейс то спринг автоматически создаст класс, который умеет
//сохранять удалять искать по id
//выполнять метод findAllByUser
public interface UserRepository extends JpaRepository<User, Long> {
    Optional<User> findByUsername(String username);
}
