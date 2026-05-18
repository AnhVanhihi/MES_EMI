package com.company.mes.sql;

import java.util.List;

public record SqlValidationResponse(
        boolean success,
        List<String> parameters,
        List<String> errors
) {
}
