package org.example.job;

import org.example.job.model.User;
import org.example.job.repo.UserRepo;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.security.crypto.password.PasswordEncoder;

import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.junit.jupiter.api.Assertions.assertThrows;

@SpringBootTest
class JobApplicationTests {

    @Autowired
    private UserRepo repo;
    @Autowired
    private PasswordEncoder passwordEncoder;

    @Test
    void testSaveUser() {
        User user1 = new User();
        user1.setUsername("same");
        user1.setPassword(passwordEncoder.encode("1234"));

        repo.saveAndFlush(user1); // force DB insert

        User user2 = new User();
        user2.setUsername("same");
        user2.setPassword(passwordEncoder.encode("5678"));

        assertThrows(DataIntegrityViolationException.class, () -> {
            repo.saveAndFlush(user2); // NOW it will fail
        });

    }
}
