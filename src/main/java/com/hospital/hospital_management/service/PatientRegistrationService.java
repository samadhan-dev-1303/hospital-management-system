
package com.hospital.hospital_management.service;

import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.hospital.hospital_management.dto.PatientRegistrationRequest;
import com.hospital.hospital_management.entity.Patient;
import com.hospital.hospital_management.entity.UserAccount;
import com.hospital.hospital_management.exception.DuplicateUsernameException;
import com.hospital.hospital_management.repository.PatientRepository;
import com.hospital.hospital_management.repository.UserAccountRepository;

@Service
public class PatientRegistrationService {

	private final PatientRepository patientRepository;
	private final UserAccountRepository userAccountRepository;
	private final PasswordEncoder passwordEncoder;

	public PatientRegistrationService(PatientRepository patientRepository, UserAccountRepository userAccountRepository,
			PasswordEncoder passwordEncoder) {

		this.patientRepository = patientRepository;
		this.userAccountRepository = userAccountRepository;
		this.passwordEncoder = passwordEncoder;
	}

	@Transactional
	public Patient registerPatient(PatientRegistrationRequest request) {

		if (userAccountRepository.existsByUsername(request.getUsername())
				|| patientRepository.findByUsername(request.getUsername()).isPresent()) {
			throw new DuplicateUsernameException("Username already exists");
		}

		Patient patient = new Patient(request.getName(), request.getAge(), request.getGender(), request.getPhone(),
				request.getDisease());

		patient.setUsername(request.getUsername());

		Patient savedPatient = patientRepository.save(patient);

		UserAccount account = new UserAccount();
		account.setUsername(request.getUsername());
		account.setPassword(passwordEncoder.encode(request.getPassword()));
		account.setRole("USER");

		userAccountRepository.save(account);

		return savedPatient;
	}
}
