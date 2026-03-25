package com.mentalsupport.chatbackend.controller;

import com.mentalsupport.chatbackend.entity.ChatMessage;
import com.mentalsupport.chatbackend.repository.MessageRepository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.client.RestTemplate;
import org.springframework.http.*;

import java.util.*;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "*")
public class ChatController {

    @Autowired
    private MessageRepository messageRepo;

    // ✅ Get messages
    @GetMapping("/messages")
    public List<ChatMessage> getMessages() {
        return messageRepo.findAll();
    }

    // ✅ Send message
    @PostMapping("/send")
    public Map<String, String> sendMessage(@RequestBody ChatMessage msg) {

        messageRepo.save(msg);

        String userMsg = msg.getContent() != null ? msg.getContent() : "";

        String reply = getAIReply(userMsg);

        ChatMessage bot = new ChatMessage();
        bot.setSender("Bot");
        bot.setContent(reply);
        messageRepo.save(bot);

        Map<String, String> res = new HashMap<>();
        res.put("reply", reply);

        return res;
    }

    // ✅ AI METHOD
    // ✅ AI METHOD
    private String getAIReply(String userMsg) {

        try {
            RestTemplate restTemplate = new RestTemplate();

            String url = "https://api.openai.com/v1/chat/completions";

            // ✅ Get API key from environment variable
            String apiKey = System.getenv("OPENAI_API_KEY");

            if (apiKey == null || apiKey.isEmpty()) {
                return "API key not configured properly.";
            }

            List<Map<String, String>> messages = new ArrayList<>();

            messages.add(Map.of(
                    "role", "system",
                    "content", "You are a caring human friend. Speak naturally and support emotionally."
            ));

            messages.add(Map.of(
                    "role", "user",
                    "content", userMsg
            ));

            Map<String, Object> request = new HashMap<>();
            request.put("model", "gpt-4o-mini");
            request.put("messages", messages);

            HttpHeaders headers = new HttpHeaders();
            headers.setBearerAuth(apiKey); // ✅ safer way
            headers.setContentType(MediaType.APPLICATION_JSON);

            HttpEntity<Map<String, Object>> entity = new HttpEntity<>(request, headers);

            Map response = restTemplate.postForObject(url, entity, Map.class);

            List choices = (List) response.get("choices");
            Map choice = (Map) choices.get(0);
            Map message = (Map) choice.get("message");

            return message.get("content").toString();

        } catch (Exception e) {
            e.printStackTrace();
            return "I'm here for you 💙 Tell me what's on your mind.";
        }
    }
}