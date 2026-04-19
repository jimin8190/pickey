package com.example.pickey.model;

import lombok.Data;
import java.time.LocalDateTime;

@Data
public class Keyboard {
    private Long id;
    private String naverId;
    private String name;
    private Integer price;
    private String imageUrl;
    private String productUrl;
    private String switchType;
    private String noiseLevel;
    private String formFactor;
    private String connectionType;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}
