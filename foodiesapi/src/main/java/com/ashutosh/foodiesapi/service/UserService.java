package com.ashutosh.foodiesapi.service;

import com.ashutosh.foodiesapi.io.UserRequest;
import com.ashutosh.foodiesapi.io.UserResponse;

public interface UserService {
    UserResponse registerUser(UserRequest request);

    String findByUserId();
}
