package com.example.accountsearch.model;

public record AccountSearchRequest(
        String branchCode,
        String accountNo
) {}
