package com.back.backend.service;

import com.back.backend.entities.Product;
import com.back.backend.entities.User;
import com.back.backend.repository.ProductRepository;
import com.back.backend.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.bind.annotation.RequestBody;

import java.util.List;

@Service
public class UserService {
    @Autowired
   private UserRepository userRepository;

   public  UserService(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    public List<User> getAllUsers() {
        return userRepository.findAll();
    }

    public User addUser(@RequestBody User user) {
      return userRepository.save(user);
    }
}
