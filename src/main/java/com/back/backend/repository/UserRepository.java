package com.back.backend.repository;

import com.back.backend.entities.Product;
import com.back.backend.entities.User;
import org.springframework.data.jpa.repository.JpaRepository;

public interface UserRepository extends JpaRepository<User, Long> {

    User findUserById(Long id);


}
