package com.library.repository;

import com.library.entity.Book;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface BookRepository extends JpaRepository<Book, Long> {
    List<String> findByTitleContainingIgnoreCaseOrAuthorContainingIgnoreCase(String title, String author);
    // Custom query methods can be added here
}
