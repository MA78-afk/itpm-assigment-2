package com.smartcampus.api.controller;

import com.smartcampus.api.dto.request.BookingRequest;
import com.smartcampus.api.dto.request.BookingStatusUpdateRequest;
import com.smartcampus.api.dto.response.ApiResponse;
import com.smartcampus.api.dto.response.BookingResponse;
import com.smartcampus.api.enums.BookingStatus;
import com.smartcampus.api.security.CustomUserDetails;
import com.smartcampus.api.service.BookingService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/bookings")
@RequiredArgsConstructor
@Tag(name = "Booking Management", description = "Endpoints for reserving campus resources")
public class BookingController {

    private final BookingService bookingService;

    @PostMapping
    @Operation(summary = "Create a new booking request")
    public ResponseEntity<ApiResponse<BookingResponse>> createBooking(
            @Valid @RequestBody BookingRequest request,
            @AuthenticationPrincipal CustomUserDetails userDetails) {
        BookingResponse response = bookingService.createBooking(userDetails.getUser().getId(), request);
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(ApiResponse.success("Booking created successfully", response));
    }

    @GetMapping("/my-bookings")
    @Operation(summary = "Get bookings for the authenticated user")
    public ResponseEntity<ApiResponse<List<BookingResponse>>> getMyBookings(
            @AuthenticationPrincipal CustomUserDetails userDetails) {
        List<BookingResponse> responses = bookingService.getUserBookings(userDetails.getUser().getId());
        return ResponseEntity.ok(ApiResponse.success("Bookings fetched successfully", responses));
    }

    @GetMapping("/{id}")
    @Operation(summary = "Get a specific booking by ID")
    public ResponseEntity<ApiResponse<BookingResponse>> getBooking(
            @PathVariable String id,
            @AuthenticationPrincipal CustomUserDetails userDetails) {
            
        boolean isAdmin = userDetails.getAuthorities().stream()
                .anyMatch(a -> a.getAuthority().equals("ROLE_ADMIN"));
                
        BookingResponse response = bookingService.getBookingById(id, userDetails.getUser().getId(), isAdmin);
        return ResponseEntity.ok(ApiResponse.success("Booking fetched successfully", response));
    }

    @GetMapping
    @PreAuthorize("hasRole('ADMIN')")
    @Operation(summary = "Get all bookings (Admin only)")
    public ResponseEntity<ApiResponse<List<BookingResponse>>> getAllBookings(
            @RequestParam(required = false) BookingStatus status) {
        List<BookingResponse> responses = bookingService.getAllBookings(status);
        return ResponseEntity.ok(ApiResponse.success("All bookings fetched successfully", responses));
    }

    @PatchMapping("/{id}/status")
    @PreAuthorize("hasRole('ADMIN')")
    @Operation(summary = "Update booking status (Approve/Reject) (Admin only)")
    public ResponseEntity<ApiResponse<BookingResponse>> updateBookingStatus(
            @PathVariable String id,
            @Valid @RequestBody BookingStatusUpdateRequest request) {
        BookingResponse response = bookingService.updateBookingStatus(id, request);
        return ResponseEntity.ok(ApiResponse.success("Booking status updated", response));
    }

    @PostMapping("/{id}/cancel")
    @Operation(summary = "Cancel own booking")
    public ResponseEntity<ApiResponse<Void>> cancelBooking(
            @PathVariable String id,
            @AuthenticationPrincipal CustomUserDetails userDetails) {
        bookingService.cancelBooking(id, userDetails.getUser().getId());
        return ResponseEntity.ok(ApiResponse.success("Booking cancelled successfully", null));
    }
}
