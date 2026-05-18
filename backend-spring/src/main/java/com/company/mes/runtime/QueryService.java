
package com.company.mes.runtime;

import org.springframework.jdbc.core.namedparam.*;
import org.springframework.stereotype.Service;

import java.util.*;

@Service
public class QueryService {

    private final NamedParameterJdbcTemplate jdbc;

    public QueryService(
            NamedParameterJdbcTemplate jdbc
    ) {
        this.jdbc = jdbc;
    }

    public List<Map<String, Object>> execute(
            String sql,
            Map<String, Object> params
    ) {

        MapSqlParameterSource source =
                new MapSqlParameterSource();

        params.forEach(source::addValue);

        return jdbc.queryForList(sql, source);
    }
}
