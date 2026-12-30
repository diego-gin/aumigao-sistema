package br.org.ong.backend.controller;

import java.util.Map;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

// Disponibiliza um endpoint para verificar se a API está em funcionamento.
@RestController
public class HealthController {

	@GetMapping("/api/health")
	public Map<String, String> health(){
		return Map.of("status", "online", "message", "API Aumigão funcionando");
	}

}