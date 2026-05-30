package com.petadoption.repository;

import com.petadoption.model.AdoptionRequest;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface AdoptionRequestRepository extends MongoRepository<AdoptionRequest, String> {
    List<AdoptionRequest> findByUserId(String userId);
    List<AdoptionRequest> findByPetId(String petId);
    List<AdoptionRequest> findByStatus(String status);
    List<AdoptionRequest> findByUserIdAndStatus(String userId, String status);
}