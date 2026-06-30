package com.example.app.config;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;

@Controller
public class SpaForwardingController {

    @GetMapping(value = {"/", "/{path:^(?!api|actuator|assets|.*\\..*).*$}/**"})
    public String forward() {
        return "forward:/index.html";
    }
}
