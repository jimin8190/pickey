package com.example.pickey.service;

import com.example.pickey.mapper.UserMapper;
import com.example.pickey.model.User;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.ResponseEntity;
import org.springframework.http.HttpEntity;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;
import org.springframework.core.ParameterizedTypeReference;
import org.springframework.http.HttpMethod;

import java.util.Map;
import java.util.UUID;

@Slf4j
@Service
@RequiredArgsConstructor
public class AuthService {

    private final UserMapper userMapper;
    private final RestTemplate restTemplate;

    @Value("${google.client-id}")
    private String googleClientId;

    public User loginWithGoogle(String idToken) {
        String url = "https://oauth2.googleapis.com/tokeninfo?id_token=" + idToken;
        ResponseEntity<Map<String, Object>> response = restTemplate.exchange(
            url, HttpMethod.GET, null, new ParameterizedTypeReference<>() {}
        );

        Map<String, Object> body = response.getBody();
        if (body == null) throw new RuntimeException("구글 토큰 검증 실패");

        String aud = String.valueOf(body.get("aud"));
        if (!googleClientId.equals(aud)) throw new RuntimeException("유효하지 않은 클라이언트 ID");

        String googleId = String.valueOf(body.get("sub"));
        String email    = String.valueOf(body.get("email"));
        String name     = String.valueOf(body.getOrDefault("name", ""));
        String picture  = String.valueOf(body.getOrDefault("picture", ""));
        String sessionToken = UUID.randomUUID().toString();

        User user = userMapper.findByGoogleId(googleId);
        if (user == null) {
            user = new User();
            user.setGoogleId(googleId);
            user.setEmail(email);
            user.setName(name);
            user.setPicture(picture);
            user.setSessionToken(sessionToken);
            userMapper.save(user);
            user.setRole("CUSTOMER");
        } else {
            user.setSessionToken(sessionToken);
            userMapper.updateSessionToken(user);
        }

        user.setSessionToken(sessionToken);
        return user;
    }

    public User findBySessionToken(String sessionToken) {
        return userMapper.findBySessionToken(sessionToken);
    }
}
