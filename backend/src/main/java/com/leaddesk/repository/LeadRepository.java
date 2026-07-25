package com.leaddesk.repository;

import com.leaddesk.entity.Lead;
import com.leaddesk.enums.LeadStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface LeadRepository extends JpaRepository<Lead, Long> {
    
    List<Lead> findByNameContainingIgnoreCaseOrEmailContainingIgnoreCase(String name, String email);

    long countByStatus(LeadStatus status);
}
