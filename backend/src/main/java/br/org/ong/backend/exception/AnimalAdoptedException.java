package br.org.ong.backend.exception;

// Exceção lançada ao tentar excluir um animal que já foi adotado.
public class AnimalAdoptedException extends RuntimeException {

    private static final long serialVersionUID = 1L;

    public AnimalAdoptedException(Long id) {
        super("Não é possível excluir o animal adotado com o ID: " + id);
    }

}