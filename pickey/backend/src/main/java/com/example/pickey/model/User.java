package com.example.pickey.model;

import lombok.Data;
import java.time.LocalDateTime;

@Data
public class User {
    private Long id;
    private String googleId;  // 구글 로그인 유저
    private String naverId;   // 네이버 로그인 유저
    private String email;
    private String name;
    private String picture;
    private String role;
    private String sessionToken;
    private LocalDateTime createdAt;
}
