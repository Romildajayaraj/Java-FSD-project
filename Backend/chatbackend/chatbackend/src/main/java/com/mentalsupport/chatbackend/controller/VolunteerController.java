package com.mentalsupport.chatbackend.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import com.mentalsupport.chatbackend.entity.VolunteerRequest;
import com.mentalsupport.chatbackend.repository.VolunteerRepository;

@RestController
@CrossOrigin(origins = "*")
@RequestMapping("/volunteer")
public class VolunteerController {

    @Autowired
    private VolunteerRepository repo;

    @PostMapping
    public VolunteerRequest saveRequest(@RequestBody VolunteerRequest req){
        return repo.save(req);
    }
}