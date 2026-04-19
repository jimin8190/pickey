package com.example.pickey.model;

import lombok.Data;
import java.time.LocalDateTime;

@Data
public class InfoArticle {
    private Long id;
    private String title;
    private String subtitle;
    private String bannerColor;
    private String switchType;
    private String content;
    private LocalDateTime createdAt;
}
