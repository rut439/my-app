package com.example.accountsearch.controller;

import com.example.accountsearch.model.AccountSearchRequest;
import com.example.accountsearch.model.AccountSearchResponse;
import com.example.accountsearch.model.ErrorResponse;
import com.example.accountsearch.service.AccountService;
import org.springframework.http.ResponseEntity;
import org.springframework.http.converter.HttpMessageNotReadableException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class AccountController {

    private final AccountService accountService;

    public AccountController(AccountService accountService) {
        this.accountService = accountService;
    }

    @PostMapping("/api/accounts/search")
    public AccountSearchResponse search(@RequestBody AccountSearchRequest request) {
        return accountService.search(request);
    }

    @ExceptionHandler(HttpMessageNotReadableException.class)
    public ResponseEntity<ErrorResponse> handleBadRequest() {
        return ResponseEntity.badRequest()
                .body(new ErrorResponse("INVALID_REQUEST", "リクエストの形式が正しくありません。"));
    }

    @ExceptionHandler(Exception.class)
    public ResponseEntity<ErrorResponse> handleInternalError() {
        return ResponseEntity.internalServerError()
                .body(new ErrorResponse("INTERNAL_SERVER_ERROR", "サーバー内部でエラーが発生しました。"));
    }
}
