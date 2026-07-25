package com.leaddesk.controller;

import com.leaddesk.dto.DashboardStatsResponse;
import com.leaddesk.dto.LeadRequestDTO;
import com.leaddesk.dto.LeadResponseDTO;
import com.leaddesk.enums.LeadStatus;
import com.leaddesk.service.LeadService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/leads")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class LeadController {

    private final LeadService leadService;

    @PostMapping
    public ResponseEntity<LeadResponseDTO> createLead(@Valid @RequestBody LeadRequestDTO request) {
        LeadResponseDTO createdLead = leadService.createLead(request);
        return new ResponseEntity<>(createdLead, HttpStatus.CREATED);
    }

    @GetMapping
    public ResponseEntity<List<LeadResponseDTO>> getAllLeads() {
        List<LeadResponseDTO> leads = leadService.getAllLeads();
        return ResponseEntity.ok(leads);
    }

    @GetMapping("/{id}")
    public ResponseEntity<LeadResponseDTO> getLeadById(@PathVariable Long id) {
        LeadResponseDTO lead = leadService.getLeadById(id);
        return ResponseEntity.ok(lead);
    }

    @PutMapping("/{id}")
    public ResponseEntity<LeadResponseDTO> updateLead(
            @PathVariable Long id,
            @Valid @RequestBody LeadRequestDTO request) {
        LeadResponseDTO updatedLead = leadService.updateLead(id, request);
        return ResponseEntity.ok(updatedLead);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteLead(@PathVariable Long id) {
        leadService.deleteLead(id);
        return ResponseEntity.noContent().build();
    }

    @PatchMapping("/{id}/status")
    public ResponseEntity<LeadResponseDTO> updateStatus(
            @PathVariable Long id,
            @RequestParam(name = "status") LeadStatus status) {
        LeadResponseDTO updatedLead = leadService.updateStatus(id, status);
        return ResponseEntity.ok(updatedLead);
    }

    @GetMapping("/search")
    public ResponseEntity<List<LeadResponseDTO>> searchLeads(
            @RequestParam(name = "keyword") String keyword) {
        List<LeadResponseDTO> leads = leadService.searchLeads(keyword);
        return ResponseEntity.ok(leads);
    }

    // Keep dashboard stats endpoint to prevent breaking frontend stats cards
    @GetMapping("/stats")
    public ResponseEntity<DashboardStatsResponse> getDashboardStats() {
        return ResponseEntity.ok(leadService.getDashboardStats());
    }
}
