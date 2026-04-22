package com.smartcampus.api.model;

import com.smartcampus.api.enums.TicketPriority;
import com.smartcampus.api.enums.TicketStatus;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.CreatedDate;
import org.springframework.data.annotation.LastModifiedDate;
import org.springframework.data.jpa.domain.support.AuditingEntityListener;

import java.time.LocalDateTime;
import java.util.List;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Entity
@Table(name = "tickets")
@EntityListeners(AuditingEntityListener.class)
public class Ticket {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private String id;
    
    private String resourceId; // Can be null if it's purely location based
    
    private String location; // Fallback if resourceId is null
    
    private String category; // e.g. PLUMBING, ELECTRICAL, IT, CLEANING
    
    @Column(length = 2000)
    private String description;
    
    @Enumerated(EnumType.STRING)
    private TicketPriority priority;
    
    private String preferredContact;
    
    @ElementCollection
    @CollectionTable(name = "ticket_images", joinColumns = @JoinColumn(name = "ticket_id"))
    @Column(name = "image_url")
    private List<String> imageUrls;
    
    @Enumerated(EnumType.STRING)
    private TicketStatus status;
    
    private String assignedTechnicianId;
    
    @Column(length = 2000)
    private String resolutionNotes;
    
    private String createdBy; // User ID

    @CreatedDate
    @Column(updatable = false)
    private LocalDateTime createdAt;

    @LastModifiedDate
    private LocalDateTime updatedAt;
}
