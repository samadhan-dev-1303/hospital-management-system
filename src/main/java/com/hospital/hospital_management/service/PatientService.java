
package com.hospital.hospital_management.service;

import java.util.List;
import java.util.Optional;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.hospital.hospital_management.entity.Patient;
import com.hospital.hospital_management.exception.PatientNotFoundException;
import com.hospital.hospital_management.repository.PatientRepository;
import com.hospital.hospital_management.repository.AppointmentRepository;
import com.hospital.hospital_management.repository.UserAccountRepository;

@Service
public class PatientService {

    private final PatientRepository patientRepository;
    private final AppointmentRepository appointmentRepository;
    private final UserAccountRepository userAccountRepository;

    public PatientService(
            PatientRepository patientRepository,
            AppointmentRepository appointmentRepository,
            UserAccountRepository userAccountRepository) {

        this.patientRepository = patientRepository;
        this.appointmentRepository = appointmentRepository;
        this.userAccountRepository = userAccountRepository;
    }

    public Patient addPatient(Patient patient) {
        return patientRepository.save(patient);
    }

    public List<Patient> getAllPatients() {
        return patientRepository.findAll();
    }

    public Patient getPatientById(int id) {
        return patientRepository.findById(id)
                .orElseThrow(() -> new PatientNotFoundException(
                        "Patient not found with ID: " + id));
    }

    public Patient updateDisease(int id, String disease) {

        Optional<Patient> optionalPatient = patientRepository.findById(id);

        if (optionalPatient.isPresent()) {
            Patient patient = optionalPatient.get();
            patient.setDisease(disease);
            return patientRepository.save(patient);
        }

        return null;
    }

    public Patient updatePatient(int id, Patient updatedPatient) {

        Optional<Patient> optionalPatient = patientRepository.findById(id);

        if (optionalPatient.isPresent()) {
            Patient patient = optionalPatient.get();

            patient.setName(updatedPatient.getName());
            patient.setAge(updatedPatient.getAge());
            patient.setGender(updatedPatient.getGender());
            patient.setPhone(updatedPatient.getPhone());
            patient.setDisease(updatedPatient.getDisease());

            return patientRepository.save(patient);
        }

        return null;
    }

    @Transactional
    public boolean deletePatient(int id) {

        Optional<Patient> optionalPatient = patientRepository.findById(id);

        if (optionalPatient.isEmpty()) {
            return false;
        }

        Patient patient = optionalPatient.get();
        String username = patient.getUsername();

        // 1. Delete patient's appointments
        appointmentRepository.deleteByPatientUsername(username);

        // 2. Delete patient's login account
        userAccountRepository.deleteByUsername(username);

        // 3. Delete patient profile
        patientRepository.delete(patient);

        return true;
    }

    // USER: Get own patient profile
    public Patient getPatientByUsername(String username) {

        return patientRepository.findByUsername(username)
                .orElseThrow(() ->
                        new PatientNotFoundException("Patient profile not found"));
    }
}
