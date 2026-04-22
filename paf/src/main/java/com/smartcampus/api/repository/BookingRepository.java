package com.smartcampus.api.repository;

import com.smartcampus.api.enums.BookingStatus;
import com.smartcampus.api.model.Booking;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.time.LocalTime;
import java.util.List;

@Repository
public interface BookingRepository extends JpaRepository<Booking, String> {
    List<Booking> findByUserId(String userId);
    List<Booking> findByStatus(BookingStatus status);

    @Query("SELECT b FROM Booking b WHERE b.resourceId = :resourceId AND b.bookingDate = :bookingDate " +
           "AND b.status NOT IN (com.smartcampus.api.enums.BookingStatus.REJECTED, com.smartcampus.api.enums.BookingStatus.CANCELLED) " +
           "AND b.startTime < :endTime AND b.endTime > :startTime")
    List<Booking> findOverlappingBookings(
        @Param("resourceId") String resourceId, 
        @Param("bookingDate") LocalDate bookingDate, 
        @Param("startTime") LocalTime startTime, 
        @Param("endTime") LocalTime endTime
    );
}
