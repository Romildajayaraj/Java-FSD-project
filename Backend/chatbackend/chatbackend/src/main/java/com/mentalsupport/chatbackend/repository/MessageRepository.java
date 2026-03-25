package com.mentalsupport.chatbackend.repository;

import com.mentalsupport.chatbackend.entity.ChatMessage;
import org.springframework.data.jpa.repository.JpaRepository;


public interface MessageRepository extends JpaRepository<ChatMessage, Long> {
}