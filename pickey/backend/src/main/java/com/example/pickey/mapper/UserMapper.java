package com.example.pickey.mapper;

import com.example.pickey.model.User;
import org.apache.ibatis.annotations.Mapper;

@Mapper
public interface UserMapper {
    User findByGoogleId(String googleId);
    User findByNaverId(String naverId);          // 네이버 ID로 유저 조회
    User findBySessionToken(String sessionToken);
    void save(User user);                        // 구글 유저 저장
    void saveNaverUser(User user);               // 네이버 유저 저장
    void updateSessionToken(User user);          // 구글 유저 세션토큰 갱신
    void updateSessionTokenByNaverId(User user); // 네이버 유저 세션토큰 갱신
}
