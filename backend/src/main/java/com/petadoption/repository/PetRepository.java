package com.petadoption.repository;

import com.petadoption.model.Pet;
import org.springframework.data.mongodb.repository.MongoRepository;
import java.util.List;

public interface PetRepository extends MongoRepository<Pet, String> {
    List<Pet> findByStatus(String status);
    List<Pet> findByType(String type);
}