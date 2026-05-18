package com.company.mes.sql;

import java.util.ArrayList;
import java.util.List;

public final class SqlValidator {

    private SqlValidator() {
    }

    public static List<String> validateRuntimeSql(String sql) {
        List<String> errors = new ArrayList<>();

        if (sql == null || sql.isBlank()) {
            errors.add("SQL is required.");
            return errors;
        }

        String normalized = stripLeadingComments(sql).trim().toLowerCase();

        if (!normalized.startsWith("select") && !normalized.startsWith("with")) {
            errors.add("Only SELECT/WITH runtime queries are allowed.");
        }

        if (containsStatementSeparator(sql)) {
            errors.add("Only a single SQL statement is allowed.");
        }

        return errors;
    }

    private static String stripLeadingComments(String sql) {
        String value = sql.stripLeading();
        boolean removedComment;

        do {
            removedComment = false;
            if (value.startsWith("--")) {
                int lineEnd = value.indexOf('\n');
                value = lineEnd >= 0 ? value.substring(lineEnd + 1).stripLeading() : "";
                removedComment = true;
            } else if (value.startsWith("/*")) {
                int commentEnd = value.indexOf("*/");
                if (commentEnd >= 0) {
                    value = value.substring(commentEnd + 2).stripLeading();
                    removedComment = true;
                }
            }
        } while (removedComment);

        return value;
    }

    private static boolean containsStatementSeparator(String sql) {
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

            if (!inSingleQuote && !inDoubleQuote && current == ';') {
                return true;
            }
        }

        return false;
    }
}
