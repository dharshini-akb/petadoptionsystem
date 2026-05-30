package com.petadoption.controller;

import com.petadoption.model.Donation;
import com.petadoption.repository.DonationRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.List;

@RestController
@RequestMapping("/api/donations")
@CrossOrigin(origins = "*")
public class DonationController {

    @Autowired
    private DonationRepository donationRepository;

    @GetMapping
    public ResponseEntity<List<Donation>> getAllDonations() {
        return ResponseEntity.ok(donationRepository.findAll());
    }

    @GetMapping("/{id}")
    public ResponseEntity<Donation> getDonationById(@PathVariable String id) {
        return donationRepository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/user/{userId}")
    public ResponseEntity<List<Donation>> getDonationsByUserId(@PathVariable String userId) {
        return ResponseEntity.ok(donationRepository.findByUserId(userId));
    }

    @GetMapping("/status/{status}")
    public ResponseEntity<List<Donation>> getDonationsByStatus(@PathVariable String status) {
        return ResponseEntity.ok(donationRepository.findByStatus(status));
    }

    @PostMapping
    public ResponseEntity<Donation> createDonation(@RequestBody Donation donation) {
        donation.setDonationDate(LocalDateTime.now());
        if (donation.getStatus() == null) {
            donation.setStatus("PENDING");
        }
        Donation savedDonation = donationRepository.save(donation);
        return ResponseEntity.status(HttpStatus.CREATED).body(savedDonation);
    }

    @PutMapping("/{id}")
    public ResponseEntity<Donation> updateDonation(@PathVariable String id, @RequestBody Donation donation) {
        return donationRepository.findById(id)
                .map(existingDonation -> {
                    donation.setId(id);
                    return ResponseEntity.ok(donationRepository.save(donation));
                })
                .orElse(ResponseEntity.notFound().build());
    }

    @PutMapping("/{id}/status")
    public ResponseEntity<Donation> updateDonationStatus(@PathVariable String id, @RequestBody String status) {
        return donationRepository.findById(id)
                .map(existingDonation -> {
                    existingDonation.setStatus(status);
                    return ResponseEntity.ok(donationRepository.save(existingDonation));
                })
                .orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteDonation(@PathVariable String id) {
        return donationRepository.findById(id)
                .map(donation -> {
                    donationRepository.delete(donation);
                    return ResponseEntity.ok().<Void>build();
                })
                .orElse(ResponseEntity.notFound().build());
    }
}