
package com.hospital.hospital_management.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.hospital.hospital_management.entity.Appointment;
import com.hospital.hospital_management.entity.Patient;
import com.hospital.hospital_management.entity.Doctor;

import com.hospital.hospital_management.exception.AppointmentNotFoundException;
import com.hospital.hospital_management.exception.PatientNotFoundException;
import com.hospital.hospital_management.exception.DoctorNotFoundException;

import com.hospital.hospital_management.repository.AppointmentRepository;
import com.hospital.hospital_management.repository.PatientRepository;
import com.hospital.hospital_management.repository.DoctorRepository;

@Service
public class AppointmentService {

    private final AppointmentRepository appointmentRepository;
    private final PatientRepository patientRepository;
    private final DoctorRepository doctorRepository;

    public AppointmentService(
            AppointmentRepository appointmentRepository,
            PatientRepository patientRepository,
            DoctorRepository doctorRepository) {

        this.appointmentRepository = appointmentRepository;
        this.patientRepository = patientRepository;
        this.doctorRepository = doctorRepository;
    }

    // ADMIN: Add appointment
    public Appointment addAppointment(Appointment appointment) {
        return appointmentRepository.save(appointment);
    }

    // USER: Book appointment
    public Appointment bookAppointment(
            Appointment appointment, String username) {

        Patient patient = patientRepository.findByUsername(username)
                .orElseThrow(() ->
                    new PatientNotFoundException("Patient profile not found"));

        if (appointment.getDoctor() == null ||
                appointment.getDoctor().getId() == null) {
            throw new IllegalArgumentException("Doctor ID is required");
        }

        Doctor doctor = doctorRepository.findById(
                appointment.getDoctor().getId())
                .orElseThrow(() ->
                    new DoctorNotFoundException("Doctor not found"));

        appointment.setPatient(patient);
        appointment.setDoctor(doctor);
        appointment.setStatus("SCHEDULED");

        return appointmentRepository.save(appointment);
    }

    // ADMIN: Get all appointments
    public List<Appointment> getAllAppointments() {
        return appointmentRepository.findAll();
    }

    // USER: Get only own appointments
    public List<Appointment> getUserAppointments(String username) {
        return appointmentRepository.findByPatientUsername(username);
    }

    // ADMIN: Get appointment by ID
    public Appointment getAppointmentById(Long id) {
        return appointmentRepository.findById(id)
                .orElseThrow(() ->
                    new AppointmentNotFoundException(
                        "Appointment not found with ID: " + id));
    }

    // USER: Cancel own appointment
    public Appointment cancelUserAppointment(Long id, String username) {

        Appointment appointment = appointmentRepository
                .findByIdAndPatientUsername(id, username)
                .orElseThrow(() ->
                    new AppointmentNotFoundException(
                        "Appointment not found"));

        if ("CANCELLED".equalsIgnoreCase(appointment.getStatus())) {
            throw new IllegalStateException("Appointment already cancelled");
        }

        appointment.setStatus("CANCELLED");

        return appointmentRepository.save(appointment);
    }

    // ADMIN: Update appointment
    public Appointment updateAppointment(
            Long id, Appointment updatedAppointment) {

        Appointment existing = appointmentRepository.findById(id)
                .orElseThrow(() ->
                    new AppointmentNotFoundException(
                        "Appointment not found with ID: " + id));

        existing.setPatient(updatedAppointment.getPatient());
        existing.setDoctor(updatedAppointment.getDoctor());
        existing.setAppointmentDateTime(
                updatedAppointment.getAppointmentDateTime());
        existing.setStatus(updatedAppointment.getStatus());

        return appointmentRepository.save(existing);
    }

    // ADMIN: Delete appointment
    public boolean deleteAppointment(Long id) {
        if (appointmentRepository.existsById(id)) {
            appointmentRepository.deleteById(id);
            return true;
        }
        return false;
    }
}
