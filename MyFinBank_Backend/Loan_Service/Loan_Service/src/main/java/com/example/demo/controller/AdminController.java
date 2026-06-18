package com.example.demo.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.example.demo.model.Loan;
import com.example.demo.service.LoanService;
@RestController
@RequestMapping("/admin")
public class AdminController {

    @Autowired
    private LoanService service;

    // ✅ GET ALL LOANS
    @GetMapping("/all")
    public List<Loan> getAllLoans() {
        return service.getAllLoans();
    }

    // ✅ APPROVE
    @PutMapping("/approve/{id}")
    public Loan approveLoan(@PathVariable Long id) {
        return service.approveLoan(id);
    }

    // ✅ REJECT
    @PutMapping("/reject/{id}")
    public Loan rejectLoan(@PathVariable Long id) {
        return service.rejectLoan(id);
    }
 // ✅ PUT LOAN ON HOLD
    @PutMapping("/hold/{id}")
    public Loan holdLoan(@PathVariable Long id) {
        return service.holdLoan(id);
    }
}
