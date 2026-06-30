package com.example.app.api;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api")
public class MessageController {

    @GetMapping("/message")
    public MessageResponse getMessage() {
        return new MessageResponse("your app is running");
    }

    public record MessageResponse(String text) {
    }
}
