
package com.hospital.hospital_management.repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.hospital.hospital_management.entity.UserAccount;

@Repository
public interface UserAccountRepository
        extends JpaRepository<UserAccount, Integer> {

    Optional<UserAccount> findByUsername(String username);

    boolean existsByUsername(String username);
    
    void deleteByUsername(String username);
}
