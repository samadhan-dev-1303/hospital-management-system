
package com.hospital.hospital_management.controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import org.springframework.security.core.Authentication;

import com.hospital.hospital_management.entity.Appointment;
import com.hospital.hospital_management.service.AppointmentService;

@RestController
@RequestMapping("/api/appointments")
public class AppointmentController {

    private final AppointmentService appointmentService;

    public AppointmentController(
            AppointmentService appointmentService) {
        this.appointmentService = appointmentService;
    }

    // ADMIN and USER: Book appointment
    @PostMapping
    public Appointment addAppointment(
            @RequestBody Appointment appointment,
            Authentication authentication) {

        if (isAdmin(authentication)) {
            return appointmentService.addAppointment(appointment);
        }

        return appointmentService.bookAppointment(
                appointment, authentication.getName());
    }

    // ADMIN: All appointments
    // USER: Own appointments only
    @GetMapping
    public List<Appointment> getAllAppointments(
            Authentication authentication) {

        if (isAdmin(authentication)) {
            return appointmentService.getAllAppointments();
        }

        return appointmentService.getUserAppointments(
                authentication.getName());
    }

    // ADMIN: Get appointment by ID
    @GetMapping("/{id}")
    public Appointment getAppointmentById(
            @PathVariable Long id,
            Authentication authentication) {

        if (!isAdmin(authentication)) {
            throw new ResponseStatusException(
                    HttpStatus.FORBIDDEN,
                    "Access denied");
        }

        return appointmentService.getAppointmentById(id);
    }

    // ADMIN: Update appointment
    @PutMapping("/{id}")
    public Appointment updateAppointment(
            @PathVariable Long id,
            @RequestBody Appointment appointment,
            Authentication authentication) {

        if (!isAdmin(authentication)) {
            throw new ResponseStatusException(
                    HttpStatus.FORBIDDEN,
                    "Access denied");
        }

        return appointmentService.updateAppointment(id, appointment);
    }

    // ADMIN: Delete any appointment
    // USER: Cancel own appointment
    @DeleteMapping("/{id}")
    public Object deleteAppointment(
            @PathVariable Long id,
            Authentication authentication) {

        if (isAdmin(authentication)) {
            return appointmentService.deleteAppointment(id);
        }

        return appointmentService.cancelUserAppointment(
                id, authentication.getName());
    }

    private boolean isAdmin(Authentication authentication) {
        return authentication.getAuthorities()
                .stream()
                .anyMatch(authority ->
                    authority.getAuthority().equals("ROLE_ADMIN"));
    }
}
