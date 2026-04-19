package com.example.pickey.model;

import lombok.Data;
import java.time.LocalDateTime;

@Data
public class User {
    private Long id;
    private String googleId;
    private String email;
    private String name;
    private String picture;
    private String role;
    private String sessionToken;
    private LocalDateTime createdAt;
}
