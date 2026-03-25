package com.mentalsupport.chatbackend.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.mentalsupport.chatbackend.entity.Contact;
import com.mentalsupport.chatbackend.repository.ContactRepository;

@RestController
@RequestMapping("/contact")
@CrossOrigin(origins = "*")
public class ContactController {

    @Autowired
    private ContactRepository repo;

    @PostMapping
    public Contact saveContact(@RequestBody Contact contact) {
        return repo.save(contact);
    }
}