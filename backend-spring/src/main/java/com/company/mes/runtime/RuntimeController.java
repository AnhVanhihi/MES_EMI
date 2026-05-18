package com.company.mes.runtime;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;

@RestController
@RequestMapping("/api/runtime")
public class RuntimeController {

    private final QueryService queryService;

    public RuntimeController(QueryService queryService) {
        this.queryService = queryService;
    }

    @PostMapping("/query")
    public RuntimeQueryResponse query(@RequestBody RuntimeQueryRequest request) {
        return queryService.execute(request.sql(), request.params());
    }

    @ExceptionHandler(IllegalArgumentException.class)
    public ResponseEntity<Map<String, String>> handleBadRequest(IllegalArgumentException exception) {
        return ResponseEntity
                .status(HttpStatus.BAD_REQUEST)
                .body(Map.of("message", exception.getMessage()));
    }
}
