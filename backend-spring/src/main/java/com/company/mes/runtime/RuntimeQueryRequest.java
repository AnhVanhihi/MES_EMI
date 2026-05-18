
package com.company.mes.runtime;

import lombok.Data;
import java.util.Map;

@Data
public class RuntimeQueryRequest {

    private String sql;

    private Map<String, Object> params;
}
