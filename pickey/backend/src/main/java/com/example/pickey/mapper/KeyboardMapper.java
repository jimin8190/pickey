package com.example.pickey.mapper;

import com.example.pickey.model.Keyboard;
import com.example.pickey.model.KeyboardSearchParams;
import org.apache.ibatis.annotations.Mapper;

import java.util.List;

@Mapper
public interface KeyboardMapper {
    List<Keyboard> findAll(int page, int size);
    List<Keyboard> searchKeyboards(KeyboardSearchParams params);
    Keyboard findById(Long id);
    void upsert(Keyboard keyboard);
}
