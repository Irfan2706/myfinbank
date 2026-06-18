package com.example.demo.model;

import jakarta.persistence.*;

@Entity
public class Loan {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @Column(name = "user_email")
    private String userEmail;
    private double amount;
    private String status;
    @Column(name = "loan_type")
    private String loanType;          // CAR, HOME
    private String documents; 
    // LICENSE,RC
@Column(name = "verification_status")
private String verificationStatus;

private double emi;
private int tenure;
    public Loan() {}

    // ✅ ID
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    // ✅ USER EMAIL
    public String getUserEmail() { return userEmail; }
    public void setUserEmail(String userEmail) { this.userEmail = userEmail; }

    // ✅ AMOUNT
    public double getAmount() { return amount; }
    public void setAmount(double amount) { this.amount = amount; }

    // ✅ STATUS
    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }

    // ✅ LOAN TYPE
    public String getLoanType() { return loanType; }
    public void setLoanType(String loanType) { this.loanType = loanType; }

    // ✅ DOCUMENTS
    public String getDocuments() { return documents; }
    public void setDocuments(String documents) { this.documents = documents; }

    // ✅ VERIFICATION STATUS
    public String getVerificationStatus() { return verificationStatus; }
    public void setVerificationStatus(String verificationStatus) { this.verificationStatus = verificationStatus; }
 // ✅ EMI
    public double getEmi() {
        return emi;
    }

    public void setEmi(double emi) {
        this.emi = emi;
    }

    // ✅ TENURE
    public int getTenure() {
        return tenure;
    }

    public void setTenure(int tenure) {
        this.tenure = tenure;
    }
}

