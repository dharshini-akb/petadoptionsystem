package com.petadoption.controller;

import com.petadoption.model.Pet;
import com.petadoption.repository.PetRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/pets")
@CrossOrigin(origins = {"http://localhost:3000", "http://localhost:3001"})
public class PetController {

    private final PetRepository petRepository;

    public PetController(PetRepository petRepository) {
        this.petRepository = petRepository;
    }

    @GetMapping
    public List<Pet> getAllPets() {
        return petRepository.findAll();
    }

    @GetMapping("/{id}")
    public ResponseEntity<Pet> getPetById(@PathVariable String id) {
        return petRepository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/status/{status}")
    public List<Pet> getPetsByStatus(@PathVariable String status) {
        return petRepository.findByStatus(status);
    }

    @GetMapping("/type/{type}")
    public List<Pet> getPetsByType(@PathVariable String type) {
        return petRepository.findByType(type);
    }

    @PostMapping
    public Pet createPet(@RequestBody Pet pet) {
        return petRepository.save(pet);
    }

    @PutMapping("/{id}")
    public ResponseEntity<Pet> updatePet(@PathVariable String id, @RequestBody Pet petDetails) {
        return petRepository.findById(id)
                .map(pet -> {
                    pet.setName(petDetails.getName());
                    pet.setType(petDetails.getType());
                    pet.setBreed(petDetails.getBreed());
                    pet.setAge(petDetails.getAge());
                    pet.setGender(petDetails.getGender());
                    pet.setDescription(petDetails.getDescription());
                    pet.setImageUrls(petDetails.getImageUrls());
                    pet.setStatus(petDetails.getStatus());
                    pet.setBeforeImageUrl(petDetails.getBeforeImageUrl());
                    pet.setAfterImageUrl(petDetails.getAfterImageUrl());
                    return ResponseEntity.ok(petRepository.save(pet));
                })
                .orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> deletePet(@PathVariable String id) {
        return petRepository.findById(id)
                .map(pet -> {
                    petRepository.delete(pet);
                    return ResponseEntity.ok().build();
                })
                .orElse(ResponseEntity.notFound().build());
    }
}