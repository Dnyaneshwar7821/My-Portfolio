package in.algule.lab;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

@RestController
class ApplicationController {
    private final ApplicationService service;
    ApplicationController(ApplicationService service) { this.service = service; }

    record Request(Role role) {}

    @PostMapping(value = "/applications", consumes = "application/json")
    ApplicationService.Result trace(@RequestBody Request request) {
        if (request.role() == null) throw new ResponseStatusException(HttpStatus.BAD_REQUEST);
        return service.trace(request.role());
    }
}
