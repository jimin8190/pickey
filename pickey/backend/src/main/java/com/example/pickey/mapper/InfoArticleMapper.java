package com.example.pickey.mapper;

import com.example.pickey.model.InfoArticle;
import org.apache.ibatis.annotations.Mapper;

import java.util.List;

@Mapper
public interface InfoArticleMapper {
    List<InfoArticle> findAll();
    InfoArticle findById(Long id);
    void save(InfoArticle article);
}
