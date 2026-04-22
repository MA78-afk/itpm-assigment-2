package com.smartcampus.api.service.impl;

import com.smartcampus.api.dto.request.BookingRequest;
import com.smartcampus.api.dto.request.BookingStatusUpdateRequest;
import com.smartcampus.api.dto.response.BookingResponse;
import com.smartcampus.api.enums.BookingStatus;
import com.smartcampus.api.enums.NotificationType;
import com.smartcampus.api.exception.BadRequestException;
import com.smartcampus.api.exception.ResourceNotFoundException;
import com.smartcampus.api.exception.UnauthorizedException;
import com.smartcampus.api.model.Booking;
import com.smartcampus.api.repository.BookingRepository;
import com.smartcampus.api.service.BookingService;
import com.smartcampus.api.service.NotificationService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class BookingServiceImpl implements BookingService {

    private final BookingRepository bookingRepository;
    private final NotificationService notificationService;

    @Override
    public BookingResponse createBooking(String userId, BookingRequest request) {
        if (request.getStartTime().isAfter(request.getEndTime()) || request.getStartTime().equals(request.getEndTime())) {
            throw new BadRequestException("End time must be after start time");
        }

        // Check for overlaps
        List<Booking> overlaps = bookingRepository.findOverlappingBookings(
                request.getResourceId(), request.getBookingDate(), request.getStartTime(), request.getEndTime());

        if (!overlaps.isEmpty()) {
            throw new BadRequestException("The resource is already booked for the requested time range.");
        }

        Booking booking = Booking.builder()
                .resourceId(request.getResourceId())
                .userId(userId)
                .bookingDate(request.getBookingDate())
                .startTime(request.getStartTime())
                .endTime(request.getEndTime())
                .purpose(request.getPurpose())
                .expectedAttendees(request.getExpectedAttendees())
                .status(BookingStatus.PENDING)
                .build();

        Booking saved = bookingRepository.save(booking);
        return mapToResponse(saved);
    }

    @Override
    public BookingResponse getBookingById(String id, String userId, boolean isAdmin) {
        Booking booking = bookingRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Booking not found."));

        if (!isAdmin && !booking.getUserId().equals(userId)) {
            throw new UnauthorizedException("You do not have permission to view this booking.");
        }

        return mapToResponse(booking);
    }

    @Override
    public List<BookingResponse> getUserBookings(String userId) {
        return bookingRepository.findByUserId(userId).stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    @Override
    public List<BookingResponse> getAllBookings(BookingStatus status) {
        List<Booking> bookings = (status != null) 
            ? bookingRepository.findByStatus(status) 
            : bookingRepository.findAll();
            
        return bookings.stream().map(this::mapToResponse).collect(Collectors.toList());
    }

    @Override
    public BookingResponse updateBookingStatus(String id, BookingStatusUpdateRequest request) {
        Booking booking = bookingRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Booking not found."));

        booking.setStatus(request.getStatus());
        if (request.getStatus() == BookingStatus.REJECTED) {
            booking.setRejectionReason(request.getRejectionReason());
        }

        Booking updated = bookingRepository.save(booking);

        // Notify user about approval or rejection
        if (request.getStatus() == BookingStatus.APPROVED || request.getStatus() == BookingStatus.REJECTED) {
            String title = "Booking " + request.getStatus().name();
            String message = "Your booking for resource " + booking.getResourceId() + " on " + booking.getBookingDate() + " was " + request.getStatus().name().toLowerCase();
            notificationService.createNotification(booking.getUserId(), NotificationType.BOOKING_UPDATE, title, message);
        }

        return mapToResponse(updated);
    }

    @Override
    public void cancelBooking(String id, String userId) {
        Booking booking = bookingRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Booking not found."));

        if (!booking.getUserId().equals(userId)) {
            throw new UnauthorizedException("You can only cancel your own bookings.");
        }

        if (booking.getStatus() == BookingStatus.APPROVED || booking.getStatus() == BookingStatus.PENDING) {
            booking.setStatus(BookingStatus.CANCELLED);
            bookingRepository.save(booking);
        } else {
            throw new BadRequestException("Cannot cancel a booking that is " + booking.getStatus());
        }
    }

    private BookingResponse mapToResponse(Booking booking) {
        return BookingResponse.builder()
                .id(booking.getId())
                .resourceId(booking.getResourceId())
                .userId(booking.getUserId())
                .bookingDate(booking.getBookingDate())
                .startTime(booking.getStartTime())
                .endTime(booking.getEndTime())
                .purpose(booking.getPurpose())
                .expectedAttendees(booking.getExpectedAttendees())
                .status(booking.getStatus())
                .rejectionReason(booking.getRejectionReason())
                .createdAt(booking.getCreatedAt())
                .updatedAt(booking.getUpdatedAt())
                .build();
    }
}
