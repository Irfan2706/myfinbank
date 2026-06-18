package com.example.demo.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.example.demo.model.Loan;
import com.example.demo.service.LoanService;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/officer")
public class OfficerController {

    @Autowired
    private LoanService service;

    @GetMapping("/all")
    public List<Loan> getAllLoans() {
        return service.getAllLoans();
    }

    @PutMapping("/verify/{id}")
    public Loan verifyLoan(@PathVariable Long id,
                           @RequestParam String status) {
        return service.verifyLoan(id, status);
    }

    @GetMapping("/document/{id}")
    public Map<String, Object> getDocs(@PathVariable Long id) {
        return service.getLoanDocuments(id);
    }

    
}
