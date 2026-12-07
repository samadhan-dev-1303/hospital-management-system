package com.hospital.hospital_management.controller;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;

@Controller
public class WebController {

  // Ye saare frontend routes ko React App par bhej dega
  @GetMapping({ "/", "/login", "/dashboard", "/patients", "/doctors", "/appointments" })
  public String index() {
    return "forward:/index.html";
  }
}