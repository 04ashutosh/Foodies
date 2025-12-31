package com.ashutosh.foodiesapi.controller;

import com.ashutosh.foodiesapi.io.UserRequest;
import com.ashutosh.foodiesapi.io.UserResponse;
import com.ashutosh.foodiesapi.service.UserService;
import lombok.AllArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

@RestController
@AllArgsConstructor
@RequestMapping("/api")
public class UserController {
    private final UserService userService;

    @PostMapping("/register")
    @ResponseStatus(HttpStatus.CREATED)
    public UserResponse registerUser(@RequestBody UserRequest request){
        return userService.registerUser(request);
    }
}
