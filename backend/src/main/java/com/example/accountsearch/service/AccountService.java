package com.example.accountsearch.service;

import com.example.accountsearch.model.Account;
import com.example.accountsearch.model.AccountSearchRequest;
import com.example.accountsearch.model.AccountSearchResponse;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class AccountService {

    private static final List<Account> MOCK_DATA = List.of(
            new Account("001", "東京支店",   "1234567"),
            new Account("001", "東京支店",   "2345678"),
            new Account("002", "大阪支店",   "3456789"),
            new Account("002", "大阪支店",   "4567890"),
            new Account("003", "名古屋支店", "5678901"),
            new Account("003", "名古屋支店", "6789012"),
            new Account("004", "福岡支店",   "7890123"),
            new Account("005", "札幌支店",   "8901234"),
            new Account("005", "札幌支店",   "9012345"),
            new Account("006", "仙台支店",   "0123456")
    );

    public AccountSearchResponse search(AccountSearchRequest request) {
        String branchCode = request.branchCode() != null ? request.branchCode() : "";
        String accountNo  = request.accountNo()  != null ? request.accountNo()  : "";

        List<Account> results = MOCK_DATA.stream()
                .filter(a -> branchCode.isEmpty() || a.branchCode().contains(branchCode))
                .filter(a -> accountNo.isEmpty()  || a.accountNo().contains(accountNo))
                .toList();

        return new AccountSearchResponse(results.size(), results);
    }
}
