package com.mentalsupport.chatbackend.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.mentalsupport.chatbackend.entity.VolunteerRequest;

public interface VolunteerRepository extends JpaRepository<VolunteerRequest, Long> {
}