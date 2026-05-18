package com.company.mes.sql;

import org.junit.jupiter.api.Test;

import static org.assertj.core.api.Assertions.assertThat;

class SqlValidatorTest {

    @Test
    void allowsRuntimeSelectWithParameters() {
        assertThat(SqlValidator.validateRuntimeSql("SELECT * FROM MGCMLAGDAT WHERE FACTORY = :P_FACTORY"))
                .isEmpty();
    }

    @Test
    void rejectsNonSelectRuntimeSql() {
        assertThat(SqlValidator.validateRuntimeSql("DELETE FROM MGCMLAGDAT"))
                .contains("Only SELECT/WITH runtime queries are allowed.");
    }
}
