package com.example.pickey.service;

import com.example.pickey.mapper.InfoArticleMapper;
import com.example.pickey.mapper.KeyboardMapper;
import com.example.pickey.model.InfoArticle;
import com.example.pickey.model.Keyboard;
import com.example.pickey.model.KeyboardSearchParams;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Map;

@Service
@RequiredArgsConstructor
public class InfoArticleService {

    private final InfoArticleMapper infoArticleMapper;
    private final KeyboardMapper keyboardMapper;

    public List<InfoArticle> getAll() {
        return infoArticleMapper.findAll();
    }

    public Map<String, Object> getDetail(Long id) {
        InfoArticle article = infoArticleMapper.findById(id);
        if (article == null) throw new RuntimeException("게시글을 찾을 수 없습니다.");

        List<Keyboard> relatedProducts = List.of();
        if (article.getSwitchType() != null && !article.getSwitchType().isBlank()) {
            KeyboardSearchParams params = new KeyboardSearchParams();
            params.setSwitchType(article.getSwitchType());
            params.setPage(0);
            params.setSize(4);
            relatedProducts = keyboardMapper.searchKeyboards(params);
        }

        return Map.of("article", article, "relatedProducts", relatedProducts);
    }

    public void create(InfoArticle article) {
        infoArticleMapper.save(article);
    }
}
