
package com.hospital.hospital_management.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.hospital.hospital_management.entity.Appointment;

public interface AppointmentRepository extends JpaRepository<Appointment, Long> {

    // Logged-in USER ki appointments
    List<Appointment> findByPatientUsername(String username);

    // Verify appointment belongs to logged-in USER
    Optional<Appointment> findByIdAndPatientUsername(Long id, String username);
    
 // Delete all appointments of a patient
    void deleteByPatientUsername(String username);

}
