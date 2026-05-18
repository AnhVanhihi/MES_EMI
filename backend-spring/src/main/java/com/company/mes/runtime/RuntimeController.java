
package com.company.mes.runtime;

import org.springframework.web.bind.annotation.*;
import java.util.*;

@RestController
@RequestMapping("/api/runtime")
@CrossOrigin
public class RuntimeController {

    private final QueryService queryService;

    public RuntimeController(
            QueryService queryService
    ) {
        this.queryService = queryService;
    }

    @PostMapping("/query")
    public List<Map<String, Object>> query(
            @RequestBody RuntimeQueryRequest req
    ) {

        return queryService.execute(
                req.getSql(),
                req.getParams()
        );
    }
}
