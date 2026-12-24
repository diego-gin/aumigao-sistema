package br.org.ong.backend.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.PositiveOrZero;

public class AnimalDTO {
	
	@NotBlank(message = "Nome obrigatório")
	private String name;
	
	@NotBlank (message ="Epécie obrigatório")
	private String species;
	
	private String breed;
	
	@NotNull(message ="Idade obrigatório")
	@PositiveOrZero( message ="Idade não pode ser negativa")
	private Integer age;

	@NotBlank(message = "Sexo obrigatório")
	private String sex;
	
	private String description;
	
	public String getDescription() {
		return description;
	}


	public void setDescription(String description) {
		this.description = description;
	}


	@NotBlank(message = "O status é obrigatório")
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


	public String getSex() {
		return sex;
	}


	public void setSex(String sex) {
		this.sex = sex;
	}


	public String getStatus() {
		return status;
	}


	public void setStatus(String status) {
		this.status = status;
	}
}