package com.smartcampus.api.service;

import com.smartcampus.api.dto.request.BookingRequest;
import com.smartcampus.api.dto.request.BookingStatusUpdateRequest;
import com.smartcampus.api.dto.response.BookingResponse;
import com.smartcampus.api.enums.BookingStatus;

import java.util.List;

public interface BookingService {
    BookingResponse createBooking(String userId, BookingRequest request);
    BookingResponse getBookingById(String id, String userId, boolean isAdmin);
    List<BookingResponse> getUserBookings(String userId);
    List<BookingResponse> getAllBookings(BookingStatus status);
    BookingResponse updateBookingStatus(String id, BookingStatusUpdateRequest request);
    void cancelBooking(String id, String userId);
}
