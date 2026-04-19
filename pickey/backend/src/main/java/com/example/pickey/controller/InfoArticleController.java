package com.example.pickey.controller;

import com.example.pickey.model.InfoArticle;
import com.example.pickey.service.InfoArticleService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api")
@RequiredArgsConstructor
public class InfoArticleController {

    private final InfoArticleService infoArticleService;

    @GetMapping("/info")
    public ResponseEntity<List<InfoArticle>> getAll() {
        return ResponseEntity.ok(infoArticleService.getAll());
    }

    @GetMapping("/info/{id}")
    public ResponseEntity<Map<String, Object>> getDetail(@PathVariable Long id) {
        return ResponseEntity.ok(infoArticleService.getDetail(id));
    }

    @PostMapping("/admin/info")
    public ResponseEntity<Void> create(@RequestBody InfoArticle article) {
        infoArticleService.create(article);
        return ResponseEntity.ok().build();
    }
}
