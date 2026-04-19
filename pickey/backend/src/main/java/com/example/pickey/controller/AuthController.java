package com.example.pickey.controller;

import com.example.pickey.model.User;
import com.example.pickey.service.AuthService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
public class AuthController {

    private final AuthService authService;

    @PostMapping("/google")
    public ResponseEntity<Map<String, Object>> googleLogin(@RequestBody Map<String, String> body) {
        String idToken = body.get("idToken");
        if (idToken == null || idToken.isBlank()) {
            return ResponseEntity.badRequest().build();
        }

        User user = authService.loginWithGoogle(idToken);
        return ResponseEntity.ok(Map.of(
            "sessionToken", user.getSessionToken(),
            "role",         user.getRole(),
            "name",         user.getName() != null ? user.getName() : "",
            "picture",      user.getPicture() != null ? user.getPicture() : "",
            "isAdmin",      "ADMIN".equals(user.getRole())
        ));
    }
}
