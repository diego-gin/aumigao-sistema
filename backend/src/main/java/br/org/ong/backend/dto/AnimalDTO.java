package br.org.ong.backend.dto;

import br.org.ong.backend.model.Sex;

import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.PositiveOrZero;
import jakarta.validation.constraints.Size;

public class AnimalDTO {

    @NotBlank(message = "O nome é obrigatório")
    @Size(max = 20, message ="O nome deve ter até 20 caracteres")
    private String name;

    @NotBlank(message = "A espécie é obrigatória")
    @Size (max = 50, message = "A espécie de ter até 50 caracteres" )
    private String species;

    @Size(max = 40, message ="A raça deve ter até 40 caracteres")
    private String breed;

    @NotNull(message = "A idade é obrigatória")
    @PositiveOrZero(message = "A idade não pode ser negativa")
    @Max(value = 20, message = "A idade não pode ultrapassar 20 anos")
    private Integer age;

    @NotNull(message = "O sexo é obrigatório")
    private Sex sex;

    @Size(max = 500, message = "A descrição deve ter até 500 caracteres")
    private String description;

    @NotBlank(message = "O status é obrigatório")
    @Size(max = 30, message = "O status deve ter até 30 caracteres")
    private String status;

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getSpecies() {
        return species;
    }

    public void setSpecies(String species) {
        this.species = species;
    }

    public String getBreed() {
        return breed;
    }

    public void setBreed(String breed) {
        this.breed = breed;
    }

    public Integer getAge() {
        return age;
    }

    public void setAge(Integer age) {
        this.age = age;
    }

    public Sex getSex() {
        return sex;
    }

    public void setSex(Sex sex) {
        this.sex = sex;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }
}