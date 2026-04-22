package com.smartcampus.api.dto.request;

import com.smartcampus.api.enums.BookingStatus;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

@Data
public class BookingStatusUpdateRequest {
    @NotNull(message = "Status cannot be null")
    private BookingStatus status;
    
    private String rejectionReason;
}
