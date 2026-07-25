package com.leaddesk.service;

import com.leaddesk.dto.DashboardStatsResponse;
import com.leaddesk.dto.LeadRequestDTO;
import com.leaddesk.dto.LeadResponseDTO;
import com.leaddesk.enums.LeadStatus;

import java.util.List;

public interface LeadService {
    LeadResponseDTO createLead(LeadRequestDTO request);
    List<LeadResponseDTO> getAllLeads();
    LeadResponseDTO getLeadById(Long id);
    LeadResponseDTO updateLead(Long id, LeadRequestDTO request);
    void deleteLead(Long id);
    LeadResponseDTO updateStatus(Long id, LeadStatus status);
    List<LeadResponseDTO> searchLeads(String keyword);
    DashboardStatsResponse getDashboardStats();
}
