package br.org.ong.backend.exception;

import java.util.HashMap;
import java.util.Map;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.http.converter.HttpMessageNotReadableException;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

@RestControllerAdvice
public class GlobalExceptionHandler {
	
	//Trata os erros de validação dos campos
	@ExceptionHandler(MethodArgumentNotValidException.class)
	public ResponseEntity<Map<String, String>> tratarValidacao(
			MethodArgumentNotValidException ex){
		Map<String,String> erros = new HashMap<>();
		ex.getBindingResult().getFieldErrors(). forEach(erro ->{
			erros.put(erro.getField(), erro.getDefaultMessage());
	});

	return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(erros);
	}
	
	//Trata erros de conversão dos dados recebidos
	@ExceptionHandler(HttpMessageNotReadableException.class)
	public ResponseEntity<Map<String, String>> tratarDadosInvalidos(
			HttpMessageNotReadableException ex){
		
		Map<String, String> erros = new HashMap<>();
		erros.put("message","JSON inválido ou valores incompatíveis com os campos");
		
		return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(erros);
	}
	
	//Trata tentativas de acesso a animais inexistentes
	@ExceptionHandler(AnimalNotFoundException.class)
	public ResponseEntity<Map< String, String>> tratarAnimalNaoEncontrado(
			AnimalNotFoundException ex){
		
		Map< String, String> erros = new HashMap<>();
		erros.put("message",ex.getMessage());
		
		return ResponseEntity.status(HttpStatus.NOT_FOUND).body(erros);
	}
	
	// Impede de excluir um animal adotado
	@ExceptionHandler(AnimalAdoptedException.class)
	public ResponseEntity<Map<String, String>> tratarAnimalAdotado(
	        AnimalAdoptedException ex) {

	    return ResponseEntity
	            .status(HttpStatus.CONFLICT)
	            .body(Map.of("message", ex.getMessage()));
	}
	
 }

