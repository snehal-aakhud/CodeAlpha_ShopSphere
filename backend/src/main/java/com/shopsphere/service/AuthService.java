package com.shopsphere.service;
import com.shopsphere.dto.AuthResponse;
import com.shopsphere.dto.RegisterRequest;
import com.shopsphere.entity.Role;
import com.shopsphere.entity.User;
import com.shopsphere.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;

import com.shopsphere.dto.LoginRequest;
import com.shopsphere.dto.LoginResponse;

import java.time.LocalDateTime;

@Service
@RequiredArgsConstructor
public class AuthService {

    private final UserRepository userRepository;
    private final BCryptPasswordEncoder passwordEncoder;
    private final JwtService jwtService;
    public String register(RegisterRequest request) {

        if (userRepository.existsByEmail(request.getEmail())) {
            return "Email already exists";
        }

        User user = User.builder()
                .fullName(request.getFullName())
                .email(request.getEmail())
                .password(passwordEncoder.encode(request.getPassword()))
                .phone(request.getPhone())
                .role(Role.CUSTOMER)
                .enabled(true)
                .createdAt(LocalDateTime.now())
                .build();

        userRepository.save(user);

        return "Registration Successful";
    }

   public AuthResponse login(LoginRequest request) {

    User user = userRepository.findByEmail(request.getEmail())
            .orElse(null);

    if (user == null) {
        return new AuthResponse(
                null,
                "Invalid Email");
    }

    if (!passwordEncoder.matches(
            request.getPassword(),
            user.getPassword())) {

        return new AuthResponse(
                null,
                "Invalid Password");
    }

    String token =
            jwtService.generateToken(
                    user.getEmail());

    return new AuthResponse(
            token,
            "Login Successful");
}
}
