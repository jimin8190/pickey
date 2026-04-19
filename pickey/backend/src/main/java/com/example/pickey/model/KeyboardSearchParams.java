package com.example.pickey.model;

import lombok.Data;

@Data
public class KeyboardSearchParams {
    private String query;
    private String switchType;
    private String noiseLevel;
    private Integer priceMin;
    private Integer priceMax;
    private String formFactor;
    private String connectionType;
    private int page = 0;
    private int size = 20;
}
