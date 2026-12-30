package br.org.ong.backend.controller;

import java.net.URI;
import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;

import jakarta.validation.Valid;

import br.org.ong.backend.dto.AnimalDTO;
import br.org.ong.backend.dto.AnimalResponseDTO;
import br.org.ong.backend.service.AnimalService;

// Disponibiliza os endpoints REST para gerenciamento de animais.
@RestController
@RequestMapping("/api/animals")
@Tag(name = "Animais", description = "Gerenciamento de animais para adoção")
public class AnimalController {

    private final AnimalService animalService;

    public AnimalController(AnimalService animalService) {
        this.animalService = animalService;
    }

    // Valida os dados recebidos e retorna HTTP 201 com a localização do recurso criado.
    @PostMapping
    @Operation(summary = "Cadastrar animal")
    public ResponseEntity<AnimalResponseDTO> create(
            @Valid @RequestBody AnimalDTO dto) {

        AnimalResponseDTO animal = animalService.create(dto);
        URI location = URI.create("/api/animals/" + animal.id());

        return ResponseEntity.created(location).body(animal);
    }

    @GetMapping
    @Operation(summary = "Listar animais")
    public ResponseEntity<List<AnimalResponseDTO>> findAll() {

        return ResponseEntity.ok(animalService.findAll());
    }

    @GetMapping("/{id}")
    @Operation(summary = "Consultar animal por ID")
    public ResponseEntity<AnimalResponseDTO> findById(
            @PathVariable("id") Long id) {

        return ResponseEntity.ok(animalService.findById(id));
    }

    // Valida os novos dados antes de encaminhar a atualização ao Service.
    @PutMapping("/{id}")
    @Operation(summary = "Atualizar animal")
    public ResponseEntity<AnimalResponseDTO> update(
            @PathVariable("id") Long id,
            @Valid @RequestBody AnimalDTO dto) {

        return ResponseEntity.ok(animalService.update(id, dto));
    }

    // Retorna HTTP 204 após a exclusão bem-sucedida.
    @DeleteMapping("/{id}")
    @Operation(summary = "Excluir animal")
    public ResponseEntity<Void> delete(
            @PathVariable("id") Long id) {

        animalService.delete(id);

        return ResponseEntity.noContent().build();
    }
}