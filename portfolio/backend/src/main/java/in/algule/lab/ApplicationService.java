package in.algule.lab;

import jakarta.persistence.*;
import java.util.UUID;
import org.hibernate.Session;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.transaction.interceptor.TransactionAspectSupport;

enum Role { JAVA, REACT, FULL_STACK }

@Entity
@Table(name="portfolio_lab_applications")
class ApplicationRow {
    @Id UUID id;
    @Enumerated(EnumType.STRING) Role role;
    String stage;
    protected ApplicationRow() {}
    ApplicationRow(Role role) {
        id = UUID.randomUUID();
        this.role = role;
        stage = "APPLIED";
    }
}

interface ApplicationRepository extends JpaRepository<ApplicationRow, UUID> {}

@Service
class ApplicationService {
    private final ApplicationRepository repository;
    private final EntityManager manager;
    ApplicationService(ApplicationRepository repository, EntityManager manager) {
        this.repository = repository;
        this.manager = manager;
    }

    record Result(UUID id, Role role, String stage, String database, boolean retained) {}

    @Transactional
    public Result trace(Role role) {
        var id = repository.saveAndFlush(new ApplicationRow(role)).id;
        manager.clear();
        var record = repository.findById(id).orElseThrow();
        String engine = manager.unwrap(Session.class)
            .doReturningWork(connection -> connection.getMetaData().getDatabaseProductName());
        TransactionAspectSupport.currentTransactionStatus().setRollbackOnly();
        return new Result(record.id, record.role, record.stage, engine, false);
    }
}
