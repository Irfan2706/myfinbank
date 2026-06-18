package com.example.demo.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.demo.model.Loan;
import com.example.demo.repository.LoanRepository;

import java.util.Arrays;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Service
public class LoanService {

    @Autowired
    private LoanRepository repo;

    // ✅ USER → Apply Loan (FINAL WITH EMI)
    public Loan applyLoan(Loan loan) {

        // ✅ VALIDATION ADDED (ONLY THIS YOU NEEDED)
        if (loan.getAmount() <= 5000) {
            throw new RuntimeException("Amount must be greater than 5,000");
        }

        loan.setStatus("PENDING");

        if (loan.getTenure() == 0) {
            loan.setTenure(12);
        }

        loan.setEmi(calculateEMI(loan.getAmount(), loan.getTenure()));

        return repo.save(loan);
    }

    // ✅ USER → View own loans
    public List<Loan> getUserLoans(String email) {
        return repo.findByUserEmail(email);
    }

    // ✅ OFFICER → View all loans
    public List<Loan> getAllLoans() {
        return repo.findAll();
    }

    // ✅ ADMIN → Reject
    public Loan rejectLoan(Long id) {
        Loan loan = repo.findById(id).orElseThrow();
        loan.setStatus("REJECTED");
        return repo.save(loan);
    }

    // ✅ EMI METHOD
    public double calculateEMI(double amount, int months) {

        // ✅ FIX: prevent division by zero
        if (months == 0) {
            months = 12;   // default 12 months ✅
        }

        return amount / months;
    }

    // ✅ REQUIRED DOCUMENTS
    public String getRequiredDocs(String loanType) {

        if ("CAR".equals(loanType)) return "LICENSE,RC";
        if ("HOME".equals(loanType)) return "AADHAR,SALARY_SLIP";
        if ("PERSONAL".equals(loanType)) return "ID_PROOF,BANK_STATEMENT";
        if ("EDUCATION".equals(loanType)) return "COLLEGE_ID,ADMISSION_LETTER";
        if ("BUSINESS".equals(loanType)) return "GST_CERTIFICATE,BANK_STATEMENT";
        if ("GOLD".equals(loanType)) return "GOLD_PROOF,ID_PROOF";

        return "";
    }

    // ✅ OFFICER → Verify Loan
    public Loan verifyLoan(Long id, String status) {

        Loan loan = repo.findById(id).orElseThrow();

        String required = getRequiredDocs(loan.getLoanType());

        String[] requiredDocs = required.split(",");
        String[] submittedDocs = loan.getDocuments().split(",");

        if (submittedDocs.length < requiredDocs.length) {
            loan.setVerificationStatus("NOT_VERIFIED");
        } else {
            loan.setVerificationStatus("VERIFIED");
        }

        return repo.save(loan);
    }
    public Loan holdLoan(Long id) {
        Loan loan = repo.findById(id).orElseThrow();
        loan.setStatus("ON_HOLD");   // ✅ new status
        return repo.save(loan);
    }

    // ✅ ADMIN → Approve ONLY if VERIFIED
    public Loan approveLoan(Long id) {

        Loan loan = repo.findById(id).orElseThrow();

        if (!"VERIFIED".equals(loan.getVerificationStatus())) {
            throw new RuntimeException("Loan not verified by officer yet!");
        }

        loan.setStatus("APPROVED");

        return repo.save(loan);
    }
    public Map<String, Object> getLoanDocuments(Long id) {

        Loan loan = repo.findById(id).orElseThrow();

        Map<String, Object> response = new HashMap<>();

        // ✅ Required docs (based on type)
        String required = getRequiredDocs(loan.getLoanType());
        List<String> requiredDocs = Arrays.asList(required.split(","));

        // ✅ Submitted docs (from DB)
        List<String> submittedDocs = Arrays.asList(loan.getDocuments().split(","));

        response.put("requiredDocs", requiredDocs);
        response.put("submittedDocs", submittedDocs);

        return response;
    }

}