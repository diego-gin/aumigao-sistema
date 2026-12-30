package br.org.ong.backend.dto;

import java.util.List;

import br.org.ong.backend.model.enums.AnimalSize;
import br.org.ong.backend.model.enums.AnimalStatus;
import br.org.ong.backend.model.enums.Sex;
import br.org.ong.backend.model.enums.Species;

import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.PositiveOrZero;
import jakarta.validation.constraints.Size;

// Representa e valida os dados recebidos para cadastro e atualização de animais.
public class AnimalDTO {

    @NotBlank(message = "O nome é obrigatório")
    @Size(max = 20, message = "O nome deve ter até 20 caracteres")
    private String name;

    @NotNull(message = "A espécie é obrigatória")
    private Species species;

    @Size(max = 40, message = "A raça deve ter até 40 caracteres")
    private String breed;

    // A idade é representada em meses, com limite de 20 anos.
    @NotNull(message = "A idade é obrigatória")
    @PositiveOrZero(message = "A idade não pode ser negativa")
    @Max(value = 240, message = "A idade não pode ultrapassar 240 meses")
    private Integer ageMonths;

    @NotNull(message = "O sexo é obrigatório")
    private Sex sex;

    @NotNull(message = "O porte é obrigatório")
    private AnimalSize size;

    @NotBlank(message = "A descrição é obrigatória")
    @Size(max = 500, message = "A descrição deve ter até 500 caracteres")
    private String description;

    // Exige pelo menos uma imagem e impede elementos nulos ou vazios.
    // A primeira imagem da lista representa a capa do animal.
    @NotEmpty(message = "É necessário informar pelo menos uma imagem")
    private List<@NotBlank(message = "A URL da imagem não pode estar vazia") String> imageUrls;

    // Valores nulos representam informações desconhecidas.
    private Boolean neutered;

    private Boolean vaccinated;

    private String specialNeeds;

    @NotNull(message = "O status é obrigatório")
    private AnimalStatus status;

	public String getName() {
		return name;
	}

	public void setName(String name) {
		this.name = name;
	}

	public Species getSpecies() {
		return species;
	}

	public void setSpecies(Species species) {
		this.species = species;
	}

	public String getBreed() {
		return breed;
	}

	public void setBreed(String breed) {
		this.breed = breed;
	}

	public Integer getAgeMonths() {
		return ageMonths;
	}

	public void setAgeMonths(Integer ageMonths) {
		this.ageMonths = ageMonths;
	}

	public Sex getSex() {
		return sex;
	}

	public void setSex(Sex sex) {
		this.sex = sex;
	}

	public AnimalSize getSize() {
		return size;
	}

	public void setSize(AnimalSize size) {
		this.size = size;
	}

	public String getDescription() {
		return description;
	}

	public void setDescription(String description) {
		this.description = description;
	}

	public List<String> getImageUrls() {
		return imageUrls;
	}

	public void setImageUrls(List<String> imageUrls) {
		this.imageUrls = imageUrls;
	}

	public Boolean getNeutered() {
		return neutered;
	}

	public void setNeutered(Boolean neutered) {
		this.neutered = neutered;
	}

	public Boolean getVaccinated() {
		return vaccinated;
	}

	public void setVaccinated(Boolean vaccinated) {
		this.vaccinated = vaccinated;
	}

	public String getSpecialNeeds() {
		return specialNeeds;
	}

	public void setSpecialNeeds(String specialNeeds) {
		this.specialNeeds = specialNeeds;
	}

	public AnimalStatus getStatus() {
		return status;
	}

	public void setStatus(AnimalStatus status) {
		this.status = status;
	}

}