package com.company.mes.sql;

import org.junit.jupiter.api.Test;

import java.util.List;

import static org.assertj.core.api.Assertions.assertThat;

class SqlParameterParserTest {

    @Test
    void detectsUniqueOracleParametersInOrder() {
        List<String> parameters = SqlParameterParser.parse("""
                SELECT *
                FROM MGCMLAGDAT
                WHERE FACTORY = :P_FACTORY
                  AND VENDOR_ID = :P_VENDOR_ID
                  AND FACTORY = :P_FACTORY
                """);

        assertThat(parameters).containsExactly("P_FACTORY", "P_VENDOR_ID");
    }

    @Test
    void ignoresParametersInsideStringsAndComments() {
        List<String> parameters = SqlParameterParser.parse("""
                SELECT ':P_LITERAL' AS TEXT_VALUE
                FROM MGCMLAGDAT
                -- WHERE FACTORY = :P_COMMENT
                /* AND VENDOR_ID = :P_BLOCK_COMMENT */
                WHERE FACTORY = :P_FACTORY
                """);

        assertThat(parameters).containsExactly("P_FACTORY");
    }
}
