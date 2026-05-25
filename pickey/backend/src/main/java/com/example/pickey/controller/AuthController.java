package com.example.pickey.controller;

import com.example.pickey.model.User;
import com.example.pickey.service.AuthService;
import jakarta.servlet.http.HttpServletResponse;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.io.IOException;
import java.net.URLEncoder;
import java.nio.charset.StandardCharsets;
import java.util.Map;

@Slf4j
@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
public class AuthController {

    private final AuthService authService;

    // 프론트엔드 주소 (네이버 로그인 후 리다이렉트 목적지)
    @Value("${app.frontend-url:http://localhost:3000}")
    private String frontendUrl;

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

    // 네이버가 로그인 완료 후 이 주소로 code와 state를 보내줌
    @GetMapping("/naver/callback")
    public void naverCallback(
        @RequestParam String code,
        @RequestParam String state,
        HttpServletResponse response
    ) throws IOException {
        try {
            User user = authService.loginWithNaver(code, state);

            // 세션 정보를 URL 쿼리파라미터로 인코딩해 프론트 /login 페이지로 리다이렉트
            String params = "sessionToken=" + user.getSessionToken()
                + "&name="    + URLEncoder.encode(user.getName()    != null ? user.getName()    : "", StandardCharsets.UTF_8)
                + "&role="    + URLEncoder.encode(user.getRole()    != null ? user.getRole()    : "", StandardCharsets.UTF_8)
                + "&picture=" + URLEncoder.encode(user.getPicture() != null ? user.getPicture() : "", StandardCharsets.UTF_8)
                + "&isAdmin=" + "ADMIN".equals(user.getRole());

            response.sendRedirect(frontendUrl + "/login?" + params);

        } catch (Exception e) {
            log.error("네이버 로그인 처리 중 오류 발생", e);
            // 로그인 실패 시 에러 메시지를 담아 /login 으로 돌려보냄
            response.sendRedirect(frontendUrl + "/login?error=naver_login_failed");
        }
    }
}
