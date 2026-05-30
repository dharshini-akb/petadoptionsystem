package com.petadoption.controller;

import com.petadoption.model.AdoptionRequest;
import com.petadoption.repository.AdoptionRequestRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/adoption-requests")
@CrossOrigin(origins = {"http://localhost:3000", "http://localhost:3001"})
public class AdoptionRequestController {

    @Autowired
    private AdoptionRequestRepository adoptionRequestRepository;

    @GetMapping
    public ResponseEntity<List<AdoptionRequest>> getAllAdoptionRequests() {
        return ResponseEntity.ok(adoptionRequestRepository.findAll());
    }

    @GetMapping("/{id}")
    public ResponseEntity<AdoptionRequest> getAdoptionRequestById(@PathVariable String id) {
        return adoptionRequestRepository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/user/{userId}")
    public ResponseEntity<List<AdoptionRequest>> getAdoptionRequestsByUserId(@PathVariable String userId) {
        return ResponseEntity.ok(adoptionRequestRepository.findByUserId(userId));
    }

    @GetMapping("/pet/{petId}")
    public ResponseEntity<List<AdoptionRequest>> getAdoptionRequestsByPetId(@PathVariable String petId) {
        return ResponseEntity.ok(adoptionRequestRepository.findByPetId(petId));
    }

    @GetMapping("/status/{status}")
    public ResponseEntity<List<AdoptionRequest>> getAdoptionRequestsByStatus(@PathVariable String status) {
        return ResponseEntity.ok(adoptionRequestRepository.findByStatus(status));
    }

    @PostMapping
    public ResponseEntity<?> createAdoptionRequest(@RequestBody Map<String, String> requestData) {
        try {
            AdoptionRequest adoptionRequest = new AdoptionRequest();
            adoptionRequest.setPetId(requestData.get("petId"));
            adoptionRequest.setUserId(requestData.get("userId"));
            adoptionRequest.setMessage(requestData.get("message"));
            adoptionRequest.setStatus("PENDING");
            adoptionRequest.setRequestDate(LocalDateTime.now());

            AdoptionRequest savedRequest = adoptionRequestRepository.save(adoptionRequest);
            return ResponseEntity.ok(savedRequest);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body("Failed to submit adoption request: " + e.getMessage());
        }
    }

    @PutMapping("/{id}")
    public ResponseEntity<?> updateAdoptionRequest(@PathVariable String id, @RequestBody Map<String, String> updateData) {
        return adoptionRequestRepository.findById(id)
                .map(request -> {
                    if (updateData.containsKey("status")) {
                        request.setStatus(updateData.get("status"));
                    }
                    if (updateData.containsKey("message")) {
                        request.setMessage(updateData.get("message"));
                    }
                    return ResponseEntity.ok(adoptionRequestRepository.save(request));
                })
                .orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteAdoptionRequest(@PathVariable String id) {
        return adoptionRequestRepository.findById(id)
                .map(request -> {
                    adoptionRequestRepository.delete(request);
                    return ResponseEntity.ok().build();
                })
                .orElse(ResponseEntity.notFound().build());
    }
}