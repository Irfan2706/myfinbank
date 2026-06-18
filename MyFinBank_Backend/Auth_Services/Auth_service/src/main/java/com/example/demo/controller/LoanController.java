package com.example.demo.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.example.demo.model.Loan;
import com.example.demo.service.LoanService;

import java.util.List;

@RestController
@RequestMapping("/loan")
public class LoanController {

    @Autowired
    private LoanService service;

    @PostMapping("/apply")
    public Loan applyLoan(@RequestBody Loan loan) {
        return service.applyLoan(loan);
    }

    // ✅ USER → View loans (IMPORTANT)
    @GetMapping("/status/{email}")
    public List<Loan> getUserLoans(@PathVariable String email) {
        return service.getUserLoans(email);
    }

    @GetMapping("/all")
    public List<Loan> getAllLoans() {
        return service.getAllLoans();
    }

    @PutMapping("/approve/{id}")
    public Loan approveLoan(@PathVariable Long id) {
        return service.approveLoan(id);
    }

    @PutMapping("/reject/{id}")
    public Loan rejectLoan(@PathVariable Long id) {
        return service.rejectLoan(id);
    }

    @PutMapping("/verify/{id}")
    public Loan verifyLoan(@PathVariable Long id, @RequestParam String status) {
        return service.verifyLoan(id, status);
    }
}