
package com.company.mes.sql;

import org.springframework.web.bind.annotation.*;
import java.util.*;

@RestController
@RequestMapping("/api/sql")
@CrossOrigin
public class SqlController {

    @PostMapping("/validate")
    public Map<String, Object> validate(
            @RequestBody Map<String, String> req
    ) {

        String sql = req.get("sql");

        List<String> params =
                SqlParameterParser.parse(sql);

        Map<String, Object> result =
                new HashMap<>();

        result.put("success", true);
        result.put("parameters", params);

        return result;
    }
}
