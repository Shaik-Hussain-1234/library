-- Check and add read_url column if not present
SET @sql = IF(
    NOT EXISTS(
        SELECT * FROM INFORMATION_SCHEMA.COLUMNS
        WHERE TABLE_SCHEMA = 'library_db'
        AND TABLE_NAME = 'books'
        AND COLUMN_NAME = 'read_url'
    ),
    'ALTER TABLE books ADD COLUMN read_url VARCHAR(500)',
    'SELECT 1'
);
PREPARE stmt FROM @sql;
EXECUTE stmt;

-- Insert Categories
INSERT INTO categories (name) VALUES 
('Programming'),
('Mathematics'),
('Electronics'),
('Mechanical'),
('Physics')
ON DUPLICATE KEY UPDATE name=VALUES(name);

-- B.Tech Books
INSERT IGNORE INTO books (title, author, isbn, category_id, description, available_copies, total_copies, cover_image_url, read_url)
SELECT 'Programming in ANSI C', 'E. Balagurusamy', 'ISBN-C-001', c.id,
'Classic C programming guide for engineering students. Covers pointers, structures, and file I/O.',
10, 10,
'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&q=80&w=400',
'https://ia801309.us.archive.org/6/items/cprogrammingbalagurusamy_202003/C%20Programming%20-%20Balagurusamy.pdf'
FROM categories c WHERE c.name='Programming';

INSERT IGNORE INTO books (title, author, isbn, category_id, description, available_copies, total_copies, cover_image_url, read_url)
SELECT 'Let Us C', 'Yashavant Kanetkar', 'ISBN-C-002', c.id,
'Extremely popular C textbook used in Indian engineering colleges.',
15, 15,
'https://images.unsplash.com/photo-1542831371-29b0f74f9713?auto=format&fit=crop&q=80&w=400',
'https://archive.org/details/LetUsCSixteenthEditionByYashavantKanetkar'
FROM categories c WHERE c.name='Programming';

INSERT IGNORE INTO books (title, author, isbn, category_id, description, available_copies, total_copies, cover_image_url, read_url)
SELECT 'Python Crash Course', 'Eric Matthes', 'ISBN-PY-001', c.id,
'Fast-paced introduction to Python programming for B.Tech students.',
12, 12,
'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&q=80&w=400',
'https://archive.org/details/python-crash-course-2nd-edition'
FROM categories c WHERE c.name='Programming';

INSERT IGNORE INTO books (title, author, isbn, category_id, description, available_copies, total_copies, cover_image_url, read_url)
SELECT 'Automate the Boring Stuff with Python', 'Al Sweigart', 'ISBN-PY-002', c.id,
'Practical Python for real automation tasks. Free to read online.',
10, 10,
'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=400',
'https://automatetheboringstuff.com/'
FROM categories c WHERE c.name='Programming';

INSERT IGNORE INTO books (title, author, isbn, category_id, description, available_copies, total_copies, cover_image_url, read_url)
SELECT 'Core Java: An Integrated Approach', 'R. Nageswara Rao', 'ISBN-JAVA-001', c.id,
'Comprehensive Java SE book popular among B.Tech CSE students.',
14, 14,
'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&q=80&w=400',
'https://www.google.com/search?q=Core+Java+Nageswara+Rao+PDF'
FROM categories c WHERE c.name='Programming';

INSERT IGNORE INTO books (title, author, isbn, category_id, description, available_copies, total_copies, cover_image_url, read_url)
SELECT 'Head First Java', 'Kathy Sierra', 'ISBN-JAVA-002', c.id,
'Visual brain-friendly introduction to Java for beginners.',
8, 8,
'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&q=80&w=400',
'https://www.oreilly.com/library/view/head-first-java/9781492091646/'
FROM categories c WHERE c.name='Programming';

INSERT IGNORE INTO books (title, author, isbn, category_id, description, available_copies, total_copies, cover_image_url, read_url)
SELECT 'Eloquent JavaScript', 'Marijn Haverbeke', 'ISBN-JS-001', c.id,
'Modern JavaScript: DOM, browser APIs, Node.js. Free online.',
9, 9,
'https://images.unsplash.com/photo-1579468118864-1b9ea3c0db4a?auto=format&fit=crop&q=80&w=400',
'https://eloquentjavascript.net/'
FROM categories c WHERE c.name='Programming';

INSERT IGNORE INTO books (title, author, isbn, category_id, description, available_copies, total_copies, cover_image_url, read_url)
SELECT 'You Dont Know JS', 'Kyle Simpson', 'ISBN-JS-002', c.id,
'Deep dive into JavaScript: scope, closures, prototypes. Free on GitHub.',
7, 7,
'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=400',
'https://github.com/getify/You-Dont-Know-JS'
FROM categories c WHERE c.name='Programming';

INSERT IGNORE INTO books (title, author, isbn, category_id, description, available_copies, total_copies, cover_image_url, read_url)
SELECT 'Introduction to Algorithms (CLRS)', 'Cormen, Leiserson, Rivest', 'ISBN-DSA-001', c.id,
'Definitive algorithm textbook for B.Tech CS worldwide.',
10, 10,
'https://images.unsplash.com/photo-1516116216624-53e697fedbea?auto=format&fit=crop&q=80&w=400',
'https://mitpress.mit.edu/books/introduction-algorithms-third-edition'
FROM categories c WHERE c.name='Programming';

INSERT IGNORE INTO books (title, author, isbn, category_id, description, available_copies, total_copies, cover_image_url, read_url)
SELECT 'Data Structures Made Easy', 'Narasimha Karumanchi', 'ISBN-DSA-002', c.id,
'Most popular DSA book for tech interviews and B.Tech exams.',
18, 18,
'https://images.unsplash.com/photo-1507721999472-8ed4421c4af2?auto=format&fit=crop&q=80&w=400',
'https://www.scribd.com/book/335763186'
FROM categories c WHERE c.name='Programming';

INSERT IGNORE INTO books (title, author, isbn, category_id, description, available_copies, total_copies, cover_image_url, read_url)
SELECT 'Higher Engineering Mathematics', 'B.S. Grewal', 'ISBN-MATH-001', c.id,
'Standard mathematics for B.Tech: Calculus, Linear Algebra, Differential Equations.',
20, 20,
'https://images.unsplash.com/photo-1509228468518-180dd482180c?auto=format&fit=crop&q=80&w=400',
'https://www.pdfdrive.com/higher-engineering-mathematics-bs-grewal-d19109700.html'
FROM categories c WHERE c.name='Mathematics';

INSERT IGNORE INTO books (title, author, isbn, category_id, description, available_copies, total_copies, cover_image_url, read_url)
SELECT 'Engineering Mathematics Vol 1', 'N.P. Bali', 'ISBN-MATH-002', c.id,
'Widely prescribed engineering mathematics text in Indian universities.',
15, 15,
'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?auto=format&fit=crop&q=80&w=400',
'https://www.google.com/search?q=NP+Bali+Engineering+Mathematics+PDF'
FROM categories c WHERE c.name='Mathematics';

INSERT IGNORE INTO books (title, author, isbn, category_id, description, available_copies, total_copies, cover_image_url, read_url)
SELECT 'University Physics', 'Young & Freedman', 'ISBN-PHY-001', c.id,
'Comprehensive physics: mechanics, thermodynamics, electromagnetism, and optics.',
12, 12,
'https://images.unsplash.com/photo-1532187863486-abf51ad9ec84?auto=format&fit=crop&q=80&w=400',
'https://www.pearson.com/en-us/subject-catalog/p/university-physics-with-modern-physics/P200000006907'
FROM categories c WHERE c.name='Physics';

INSERT IGNORE INTO books (title, author, isbn, category_id, description, available_copies, total_copies, cover_image_url, read_url)
SELECT 'Fundamentals of Electric Circuits', 'Alexander & Sadiku', 'ISBN-EE-001', c.id,
'Gold-standard circuit analysis text for ECE and EEE students.',
10, 10,
'https://images.unsplash.com/photo-1507413245164-6160d8298b31?auto=format&fit=crop&q=80&w=400',
'https://www.mheducation.com/highered/product/fundamentals-electric-circuits'
FROM categories c WHERE c.name='Electronics';

INSERT IGNORE INTO books (title, author, isbn, category_id, description, available_copies, total_copies, cover_image_url, read_url)
SELECT 'Operating System Concepts', 'Silberschatz, Galvin, Gagne', 'ISBN-OS-001', c.id,
'Classic OS textbook: processes, threads, memory management, storage, distributed systems.',
11, 11,
'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=400',
'https://www.os-book.com/OS10/'
FROM categories c WHERE c.name='Programming';

INSERT IGNORE INTO books (title, author, isbn, category_id, description, available_copies, total_copies, cover_image_url, read_url)
SELECT 'Computer Networks', 'Andrew S. Tanenbaum', 'ISBN-CN-001', c.id,
'Complete computer networking: protocols, TCP/IP, routing, and security.',
9, 9,
'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&q=80&w=400',
'https://www.amazon.com/Computer-Networks-5th-Andrew-Tanenbaum/dp/0132126958'
FROM categories c WHERE c.name='Electronics';
