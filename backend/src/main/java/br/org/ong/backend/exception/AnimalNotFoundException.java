package br.org.ong.backend.exception;

public class AnimalNotFoundException extends RuntimeException {

    private static final long serialVersionUID = 1L;

    public AnimalNotFoundException(Long id) {
        super("Animal não encontrado com o ID: " + id);
    }
}