package com.example.pickey.service;

import com.example.pickey.mapper.UserMapper;
import com.example.pickey.model.User;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.ResponseEntity;
import org.springframework.http.HttpEntity;
import org.springframework.http.HttpHeaders;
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

    @Value("${naver.login.client-id}")
    private String naverLoginClientId;

    @Value("${naver.login.client-secret}")
    private String naverLoginClientSecret;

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

    public User loginWithNaver(String code, String state) {
        // 1단계: 네이버로부터 받은 code를 이용해 실제 access_token을 요청
        String tokenUrl = "https://nid.naver.com/oauth2.0/token"
            + "?grant_type=authorization_code"
            + "&client_id=" + naverLoginClientId
            + "&client_secret=" + naverLoginClientSecret
            + "&code=" + code
            + "&state=" + state;

        ResponseEntity<Map<String, Object>> tokenResponse = restTemplate.exchange(
            tokenUrl, HttpMethod.GET, null, new ParameterizedTypeReference<>() {}
        );

        Map<String, Object> tokenBody = tokenResponse.getBody();
        if (tokenBody == null || tokenBody.get("access_token") == null) {
            throw new RuntimeException("네이버 토큰 교환 실패");
        }

        String accessToken = String.valueOf(tokenBody.get("access_token"));

        // 2단계: access_token으로 네이버 사용자 정보를 조회
        HttpHeaders headers = new HttpHeaders();
        headers.setBearerAuth(accessToken); // Authorization: Bearer {accessToken}
        HttpEntity<Void> entity = new HttpEntity<>(headers);

        ResponseEntity<Map<String, Object>> profileResponse = restTemplate.exchange(
            "https://openapi.naver.com/v1/nid/me",
            HttpMethod.GET, entity, new ParameterizedTypeReference<>() {}
        );

        Map<String, Object> profileBody = profileResponse.getBody();
        if (profileBody == null) throw new RuntimeException("네이버 프로필 조회 실패");

        // 네이버 응답 구조: { resultcode, message, response: { id, email, name, profile_image } }
        @SuppressWarnings("unchecked")
        Map<String, Object> responseData = (Map<String, Object>) profileBody.get("response");

        String naverId      = String.valueOf(responseData.get("id"));
        String email        = String.valueOf(responseData.getOrDefault("email", ""));
        String name         = String.valueOf(responseData.getOrDefault("name", ""));
        String picture      = String.valueOf(responseData.getOrDefault("profile_image", ""));
        String sessionToken = UUID.randomUUID().toString();

        // 3단계: DB에 유저가 있으면 세션토큰만 갱신, 없으면 신규 저장
        User user = userMapper.findByNaverId(naverId);
        if (user == null) {
            user = new User();
            user.setNaverId(naverId);
            user.setEmail(email);
            user.setName(name);
            user.setPicture(picture);
            user.setSessionToken(sessionToken);
            userMapper.saveNaverUser(user);
            user.setRole("CUSTOMER");
        } else {
            user.setSessionToken(sessionToken);
            userMapper.updateSessionTokenByNaverId(user);
        }

        user.setSessionToken(sessionToken);
        return user;
    }
}
