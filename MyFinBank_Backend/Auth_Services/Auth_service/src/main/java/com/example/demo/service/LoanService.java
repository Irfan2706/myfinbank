package com.example.demo.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.demo.model.Loan;
import com.example.demo.repository.LoanRepository;

import java.util.List;

@Service
public class LoanService {

    @Autowired
    private LoanRepository repo;

    // ✅ USER → Apply Loan (FINAL WITH EMI)
    public Loan applyLoan(Loan loan) {

        loan.setStatus("PENDING");

        // ✅ EMI CALCULATION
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
        return amount / months; // ✅ simple EMI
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

    // ✅ ADMIN → Approve ONLY if VERIFIED
    public Loan approveLoan(Long id) {

        Loan loan = repo.findById(id).orElseThrow();

        if (!"VERIFIED".equals(loan.getVerificationStatus())) {
            throw new RuntimeException("Loan not verified by officer yet!");
        }

        loan.setStatus("APPROVED");

        return repo.save(loan);
    }
}