package com.company.mes.sql;

import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/sql")
public class SqlController {

    @PostMapping("/validate")
    public SqlValidationResponse validate(@RequestBody SqlValidationRequest request) {
        List<String> parameters = SqlParameterParser.parse(request.sql());
        List<String> errors = SqlValidator.validateRuntimeSql(request.sql());

        return new SqlValidationResponse(errors.isEmpty(), parameters, errors);
    }
}
