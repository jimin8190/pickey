package com.example.pickey.controller;

import com.example.pickey.model.Keyboard;
import com.example.pickey.model.KeyboardSearchParams;
import com.example.pickey.service.KeyboardService;
import com.example.pickey.service.NaverShoppingService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api")
@RequiredArgsConstructor
public class KeyboardController {

    private final KeyboardService keyboardService;
    private final NaverShoppingService naverShoppingService;

    @GetMapping("/keyboards")
    public ResponseEntity<List<Keyboard>> getAll(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "20") int size) {
        return ResponseEntity.ok(keyboardService.getAll(page, size));
    }

    @GetMapping("/keyboards/search")
    public ResponseEntity<List<Keyboard>> search(
            @RequestParam(required = false) String query,
            @RequestParam(required = false) String switchType,
            @RequestParam(required = false) String noiseLevel,
            @RequestParam(required = false) Integer priceMin,
            @RequestParam(required = false) Integer priceMax,
            @RequestParam(required = false) String formFactor,
            @RequestParam(required = false) String connectionType,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "20") int size) {

        KeyboardSearchParams params = new KeyboardSearchParams();
        params.setQuery(query != null && !query.isBlank() ? query.trim() : null);
        params.setSwitchType(switchType);
        params.setNoiseLevel(noiseLevel);
        params.setPriceMin(priceMin);
        params.setPriceMax(priceMax);
        params.setFormFactor(formFactor);
        params.setConnectionType(connectionType);
        params.setPage(page);
        params.setSize(size);

        return ResponseEntity.ok(keyboardService.search(params));
    }

    @GetMapping("/keyboards/{id}")
    public ResponseEntity<Keyboard> getById(@PathVariable Long id) {
        Keyboard kb = keyboardService.getById(id);
        if (kb == null) return ResponseEntity.notFound().build();
        return ResponseEntity.ok(kb);
    }

    @PostMapping("/admin/sync")
    public ResponseEntity<Map<String, String>> sync() {
        naverShoppingService.syncKeyboards();
        return ResponseEntity.ok(Map.of("status", "sync started"));
    }
}
