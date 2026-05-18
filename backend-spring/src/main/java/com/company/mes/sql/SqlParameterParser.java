package com.company.mes.sql;

import java.util.ArrayList;
import java.util.LinkedHashSet;
import java.util.List;
import java.util.Set;

public final class SqlParameterParser {

    private SqlParameterParser() {
    }

    public static List<String> parse(String sql) {
        Set<String> parameters = new LinkedHashSet<>();

        if (sql == null || sql.isBlank()) {
            return new ArrayList<>(parameters);
        }

        boolean inSingleQuote = false;
        boolean inDoubleQuote = false;
        boolean inLineComment = false;
        boolean inBlockComment = false;

        for (int i = 0; i < sql.length(); i++) {
            char current = sql.charAt(i);
            char next = i + 1 < sql.length() ? sql.charAt(i + 1) : '\0';

            if (inLineComment) {
                if (current == '\n' || current == '\r') {
                    inLineComment = false;
                }
                continue;
            }

            if (inBlockComment) {
                if (current == '*' && next == '/') {
                    inBlockComment = false;
                    i++;
                }
                continue;
            }

            if (!inSingleQuote && !inDoubleQuote && current == '-' && next == '-') {
                inLineComment = true;
                i++;
                continue;
            }

            if (!inSingleQuote && !inDoubleQuote && current == '/' && next == '*') {
                inBlockComment = true;
                i++;
                continue;
            }

            if (!inDoubleQuote && current == '\'') {
                if (inSingleQuote && next == '\'') {
                    i++;
                } else {
                    inSingleQuote = !inSingleQuote;
                }
                continue;
            }

            if (!inSingleQuote && current == '"') {
                inDoubleQuote = !inDoubleQuote;
                continue;
            }

            if (!inSingleQuote && !inDoubleQuote && current == ':' && isParameterStart(next)) {
                int start = i + 1;
                int end = start + 1;

                while (end < sql.length() && isParameterPart(sql.charAt(end))) {
                    end++;
                }

                parameters.add(sql.substring(start, end).toUpperCase());
                i = end - 1;
            }
        }

        return new ArrayList<>(parameters);
    }

    private static boolean isParameterStart(char value) {
        return Character.isLetter(value) || value == '_';
    }

    private static boolean isParameterPart(char value) {
        return Character.isLetterOrDigit(value) || value == '_';
    }
}
