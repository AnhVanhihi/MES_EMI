package com.company.mes.runtime;

import com.company.mes.sql.SqlParameterParser;
import com.company.mes.sql.SqlValidator;
import org.springframework.jdbc.core.namedparam.MapSqlParameterSource;
import org.springframework.jdbc.core.namedparam.NamedParameterJdbcTemplate;
import org.springframework.stereotype.Service;

import java.util.LinkedHashSet;
import java.util.List;
import java.util.Map;
import java.util.Objects;
import java.util.Set;

@Service
public class QueryService {

    private final NamedParameterJdbcTemplate jdbc;

    public QueryService(NamedParameterJdbcTemplate jdbc) {
        this.jdbc = jdbc;
    }

    public RuntimeQueryResponse execute(String sql, Map<String, Object> params) {
        List<String> validationErrors = SqlValidator.validateRuntimeSql(sql);
        if (!validationErrors.isEmpty()) {
            throw new IllegalArgumentException(String.join(" ", validationErrors));
        }

        List<String> requiredParameters = SqlParameterParser.parse(sql);
        MapSqlParameterSource source = new MapSqlParameterSource();

        for (String parameter : requiredParameters) {
            if (params == null || !params.containsKey(parameter)) {
                throw new IllegalArgumentException("Missing required parameter: " + parameter);
            }
            source.addValue(parameter, params.get(parameter));
        }

        List<Map<String, Object>> rows = jdbc.queryForList(sql, source);
        Set<String> columns = new LinkedHashSet<>();

        rows.stream()
                .filter(Objects::nonNull)
                .flatMap(row -> row.keySet().stream())
                .forEach(columns::add);

        return new RuntimeQueryResponse(List.copyOf(columns), rows, rows.size());
    }
}
