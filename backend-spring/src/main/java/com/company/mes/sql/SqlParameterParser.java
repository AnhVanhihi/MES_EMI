
package com.company.mes.sql;

import java.util.*;
import java.util.regex.*;

public class SqlParameterParser {

    private static final Pattern PATTERN =
            Pattern.compile(":([A-Za-z0-9_]+)");

    public static List<String> parse(String sql) {

        Matcher matcher = PATTERN.matcher(sql);

        Set<String> result = new LinkedHashSet<>();

        while (matcher.find()) {
            result.add(matcher.group(1));
        }

        return new ArrayList<>(result);
    }
}
