package com.company.mes.runtime;

import java.util.Map;

public record RuntimeQueryRequest(
        String sql,
        Map<String, Object> params
) {
}
