package in.algule.lab;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.test.web.servlet.MockMvc;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;
import static org.assertj.core.api.Assertions.assertThat;

@SpringBootTest(properties = {"spring.datasource.url=jdbc:h2:mem:tests;MODE=PostgreSQL","spring.datasource.username=sa","spring.datasource.password="})
@AutoConfigureMockMvc
class LabTest {
    @Autowired MockMvc mvc;
    @Autowired ApplicationRepository repository;

    @Test void publicTraceIsEphemeral() throws Exception {
        mvc.perform(post("/applications").contentType("application/json").content("{\"role\":\"JAVA\"}"))
            .andExpect(status().isOk()).andExpect(jsonPath("$.stage").value("APPLIED"))
            .andExpect(jsonPath("$.retained").value(false));
        assertThat(repository.count()).isZero();
    }

    @Test void rejectedInput() throws Exception {
        mvc.perform(post("/applications").contentType("application/json").content("{\"role\":\"OTHER\"}"))
            .andExpect(status().isBadRequest());
        mvc.perform(get("/applications")).andExpect(status().isForbidden());
    }
}
