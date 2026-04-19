package com.example.pickey.service;

import com.example.pickey.mapper.KeyboardMapper;
import com.example.pickey.model.Keyboard;
import com.example.pickey.model.KeyboardSearchParams;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class KeyboardService {

    private final KeyboardMapper keyboardMapper;

    public List<Keyboard> getAll(int page, int size) {
        return keyboardMapper.findAll(page, size);
    }

    public List<Keyboard> search(KeyboardSearchParams params) {
        return keyboardMapper.searchKeyboards(params);
    }

    public Keyboard getById(Long id) {
        return keyboardMapper.findById(id);
    }
}
