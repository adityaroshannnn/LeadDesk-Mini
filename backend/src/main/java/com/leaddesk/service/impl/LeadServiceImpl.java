package com.leaddesk.service.impl;

import com.leaddesk.dto.DashboardStatsResponse;
import com.leaddesk.dto.LeadRequestDTO;
import com.leaddesk.dto.LeadResponseDTO;
import com.leaddesk.entity.Lead;
import com.leaddesk.enums.LeadStatus;
import com.leaddesk.exception.LeadNotFoundException;
import com.leaddesk.repository.LeadRepository;
import com.leaddesk.service.LeadService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Transactional
public class LeadServiceImpl implements LeadService {

    private final LeadRepository leadRepository;

    @Override
    public LeadResponseDTO createLead(LeadRequestDTO request) {
        Lead lead = Lead.builder()
                .name(request.getName())
                .email(request.getEmail())
                .budgetRange(request.getBudgetRange())
                .message(request.getMessage())
                .status(LeadStatus.NEW)
                .build();

        Lead savedLead = leadRepository.save(lead);
        return mapToResponse(savedLead);
    }

    @Override
    @Transactional(readOnly = true)
    public List<LeadResponseDTO> getAllLeads() {
        return leadRepository.findAll().stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    @Override
    @Transactional(readOnly = true)
    public LeadResponseDTO getLeadById(Long id) {
        Lead lead = leadRepository.findById(id)
                .orElseThrow(() -> new LeadNotFoundException("Lead not found with id: " + id));
        return mapToResponse(lead);
    }

    @Override
    public LeadResponseDTO updateLead(Long id, LeadRequestDTO request) {
        Lead lead = leadRepository.findById(id)
                .orElseThrow(() -> new LeadNotFoundException("Lead not found with id: " + id));
        
        lead.setName(request.getName());
        lead.setEmail(request.getEmail());
        lead.setBudgetRange(request.getBudgetRange());
        lead.setMessage(request.getMessage());
        
        Lead updatedLead = leadRepository.save(lead);
        return mapToResponse(updatedLead);
    }

    @Override
    public void deleteLead(Long id) {
        if (!leadRepository.existsById(id)) {
            throw new LeadNotFoundException("Lead not found with id: " + id);
        }
        leadRepository.deleteById(id);
    }

    @Override
    public LeadResponseDTO updateStatus(Long id, LeadStatus status) {
        Lead lead = leadRepository.findById(id)
                .orElseThrow(() -> new LeadNotFoundException("Lead not found with id: " + id));
        lead.setStatus(status);
        Lead updatedLead = leadRepository.save(lead);
        return mapToResponse(updatedLead);
    }

    @Override
    @Transactional(readOnly = true)
    public List<LeadResponseDTO> searchLeads(String keyword) {
        if (keyword == null || keyword.trim().isEmpty()) {
            return getAllLeads();
        }
        return leadRepository.findByNameContainingIgnoreCaseOrEmailContainingIgnoreCase(keyword, keyword)
                .stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    @Override
    @Transactional(readOnly = true)
    public DashboardStatsResponse getDashboardStats() {
        long total = leadRepository.count();
        long newCount = leadRepository.countByStatus(LeadStatus.NEW);
        long contactedCount = leadRepository.countByStatus(LeadStatus.CONTACTED);
        long closedCount = leadRepository.countByStatus(LeadStatus.CLOSED);

        return DashboardStatsResponse.builder()
                .totalLeads(total)
                .newLeads(newCount)
                .contactedLeads(contactedCount)
                .closedLeads(closedCount)
                .build();
    }

    private LeadResponseDTO mapToResponse(Lead lead) {
        return LeadResponseDTO.builder()
                .id(lead.getId())
                .name(lead.getName())
                .email(lead.getEmail())
                .budgetRange(lead.getBudgetRange())
                .message(lead.getMessage())
                .status(lead.getStatus())
                .createdAt(lead.getCreatedAt())
                .updatedAt(lead.getUpdatedAt())
                .build();
    }
}
