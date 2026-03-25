package com.mentalsupport.chatbackend.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.mentalsupport.chatbackend.entity.Contact;

public interface ContactRepository extends JpaRepository<Contact, Long> {
}