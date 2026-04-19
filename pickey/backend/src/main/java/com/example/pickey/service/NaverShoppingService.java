package com.example.pickey.service;

import com.example.pickey.mapper.KeyboardMapper;
import com.example.pickey.model.Keyboard;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.*;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;
import org.springframework.web.util.UriComponentsBuilder;

import java.net.URI;
import java.util.List;
import java.util.Map;

@Slf4j
@Service
@RequiredArgsConstructor
public class NaverShoppingService {

    private final RestTemplate restTemplate;
    private final KeyboardMapper keyboardMapper;

    @Value("${naver.api.client-id}")
    private String clientId;

    @Value("${naver.api.client-secret}")
    private String clientSecret;

    @Value("${naver.api.base-url}")
    private String baseUrl;

    private static final String[] KEYWORDS = {
        // 스위치 타입별
        "기계식 키보드 청축",
        "기계식 키보드 적축",
        "기계식 키보드 갈축",
        "기계식 키보드 흑축",
        "기계식 키보드 은축",
        "무소음 기계식 키보드",
        "광축 키보드",
        "무접점 키보드",
        // 폼팩터별
        "풀배열 기계식 키보드",
        "텐키리스 키보드",
        "75% 키보드",
        "65% 키보드",
        "60% 키보드",
        // 연결방식
        "블루투스 기계식 키보드",
        "무선 기계식 키보드",
        "유무선 키보드",
        // 브랜드
        "레오폴드 키보드",
        "한성 기계식 키보드",
        "앱코 기계식 키보드",
        "COX 기계식 키보드",
        "키크론 키보드",
        "nuphy 키보드",
        "누피 키보드",
        "바밀로 키보드",
        "HHKB",
        "리얼포스 키보드",
        "듀얼력 키보드",
        "닌자 기계식 키보드",
        "로지텍 키보드",
        "커세어 키보드",
        "엠스톤 키보드",
        "펀키스 키보드",
        "프리플로우 키보드",
        "SPM 키보드",
        "지클릭커 키보드",
        // 용도/특성
        "게이밍 기계식 키보드",
        "사무용 기계식 키보드",
        "핫스왑 키보드",
        "RGB 기계식 키보드",
        "맥 기계식 키보드",
    };

    @Scheduled(cron = "0 0 3 * * *")
    public void syncKeyboards() {
        int savedCount = 0;
        int failCount = 0;

        for (String keyword : KEYWORDS) {
            try {
                List<Map<String, Object>> items = fetchItems(keyword);
                for (Map<String, Object> item : items) {
                    try {
                        Keyboard keyboard = parseItem(item);
                        keyboardMapper.upsert(keyboard);
                        savedCount++;
                    } catch (Exception e) {
                        log.warn("아이템 파싱/저장 실패: {}", item.get("title"), e);
                        failCount++;
                    }
                }
                Thread.sleep(100); // Naver API rate limit: 10/sec
            } catch (InterruptedException e) {
                Thread.currentThread().interrupt();
                log.error("Sync 중단됨 (interrupted)");
                break;
            } catch (Exception e) {
                log.error("키워드 '{}' 검색 실패: {}", keyword, e.getMessage(), e);
                failCount++;
            }
        }

        log.info("Sync 완료 — 저장: {}, 실패: {}", savedCount, failCount);
    }

    @SuppressWarnings("unchecked")
    private List<Map<String, Object>> fetchItems(String keyword) {
        HttpHeaders headers = new HttpHeaders();
        headers.set("X-Naver-Client-Id", clientId);
        headers.set("X-Naver-Client-Secret", clientSecret);

        URI uri = UriComponentsBuilder.fromHttpUrl(baseUrl)
            .queryParam("query", keyword)
            .queryParam("display", 100)
            .queryParam("sort", "sim")
            .build()
            .encode()
            .toUri();

        ResponseEntity<Map> response = restTemplate.exchange(
            uri, HttpMethod.GET, new HttpEntity<>(headers), Map.class
        );

        Map<String, Object> body = response.getBody();
        if (body == null) return List.of();
        return (List<Map<String, Object>>) body.getOrDefault("items", List.of());
    }

    private Keyboard parseItem(Map<String, Object> item) {
        Keyboard kb = new Keyboard();
        kb.setNaverId(String.valueOf(item.get("productId")));
        kb.setName(stripHtml(String.valueOf(item.get("title"))));
        kb.setPrice(Integer.parseInt(String.valueOf(item.get("lprice"))));
        kb.setImageUrl(String.valueOf(item.get("image")));
        kb.setProductUrl(String.valueOf(item.get("link")));

        String title = kb.getName();
        kb.setSwitchType(inferSwitchType(title));
        kb.setNoiseLevel(inferNoiseLevel(kb.getSwitchType(), title));
        kb.setFormFactor(inferFormFactor(title));
        kb.setConnectionType(inferConnectionType(title));

        return kb;
    }

    String inferSwitchType(String title) {
        if (title == null) return null;
        String t = title.toLowerCase();
        if (t.contains("청축") || t.contains("그린축") || t.contains("클릭")) return "clicky";
        if (t.contains("적축") || t.contains("리니어") || t.contains("linear") || t.contains("silent red")) return "linear";
        if (t.contains("갈축") || t.contains("택타일") || t.contains("브라운") || t.contains("tactile")) return "tactile";
        if (t.contains("무접점") || t.contains("topre")) return "topre";
        return null;
    }

    String inferNoiseLevel(String switchType, String title) {
        if (switchType == null) return null;
        String t = title != null ? title.toLowerCase() : "";
        return switch (switchType) {
            case "clicky" -> "loud";
            case "linear" -> (t.contains("무소음") || t.contains("silent")) ? "quiet" : "medium";
            case "topre", "tactile" -> "quiet";
            default -> null;
        };
    }

    String inferFormFactor(String title) {
        if (title == null) return null;
        String t = title.toLowerCase();
        if (t.contains("풀배열") || t.contains("풀사이즈") || t.contains("104") || t.contains("108")) return "full";
        if (t.contains("텐키리스") || t.contains("tkl") || t.contains("87") || t.contains("88")) return "tkl";
        if (t.contains("75%") || t.contains("75 %") || t.contains("84")) return "75";
        if (t.contains("65%") || t.contains("65 %") || t.contains("68")) return "65";
        if (t.contains("60%") || t.contains("60 %") || t.contains("61") || t.contains("62")) return "60";
        return null;
    }

    String inferConnectionType(String title) {
        if (title == null) return null;
        String t = title.toLowerCase();
        if (t.contains("유무선") || t.contains("블루투스") || t.contains("bluetooth") || t.contains("무선")) return "wireless";
        if (t.contains("유선")) return "wired";
        return null;
    }

    private String stripHtml(String text) {
        return text.replaceAll("<[^>]+>", "");
    }
}
