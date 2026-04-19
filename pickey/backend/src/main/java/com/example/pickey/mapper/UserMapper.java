package com.example.pickey.mapper;

import com.example.pickey.model.User;
import org.apache.ibatis.annotations.Mapper;

@Mapper
public interface UserMapper {
    User findByGoogleId(String googleId);
    User findBySessionToken(String sessionToken);
    void save(User user);
    void updateSessionToken(User user);
}
