package com.example.accountsearch.model;

import java.util.List;

public record AccountSearchResponse(
        int totalCount,
        List<Account> accounts
) {}
