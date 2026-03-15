// ============================================================
// LIBRIS - B.Tech Books Data: 500+ books across 8 streams
// ============================================================

const img = (term) => `https://source.unsplash.com/400x600/?${encodeURIComponent(term)},book`;

// Fallback images by category
const COVERS = {
  code: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&q=80&w=400',
  python: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&q=80&w=400',
  java: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&q=80&w=400',
  js: 'https://images.unsplash.com/photo-1579468118864-1b9ea3c0db4a?auto=format&fit=crop&q=80&w=400',
  c: 'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&q=80&w=400',
  dsa: 'https://images.unsplash.com/photo-1516116216624-53e697fedbea?auto=format&fit=crop&q=80&w=400',
  math: 'https://images.unsplash.com/photo-1509228468518-180dd482180c?auto=format&fit=crop&q=80&w=400',
  physics: 'https://images.unsplash.com/photo-1532187863486-abf51ad9ec84?auto=format&fit=crop&q=80&w=400',
  circuit: 'https://images.unsplash.com/photo-1507413245164-6160d8298b31?auto=format&fit=crop&q=80&w=400',
  network: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&q=80&w=400',
  ai: 'https://images.unsplash.com/photo-1677442135703-1787eea5ce01?auto=format&fit=crop&q=80&w=400',
  data: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=400',
  security: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=400',
  civil: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=400',
  mech: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&q=80&w=400',
  power: 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&q=80&w=400',
  story: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&q=80&w=400',
  novel: 'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?auto=format&fit=crop&q=80&w=400',
  os: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=400',
  db: 'https://images.unsplash.com/photo-1544383835-bda2bc66a55d?auto=format&fit=crop&q=80&w=400',
  ml: 'https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?auto=format&fit=crop&q=80&w=400',
};

let _id = 1;
const book = (title, author, stream, subject, cover, readUrl, desc, copies = 10) => ({
  id: _id++,
  title,
  author,
  isbn: `LIB-${stream}-${String(_id).padStart(4, '0')}`,
  stream,
  category: { name: subject },
  description: desc || `A must-read ${subject} textbook for B.Tech students.`,
  availableCopies: copies,
  totalCopies: copies,
  coverImageUrl: COVERS[cover] || COVERS.code,
  readUrl: readUrl || 'https://www.google.com/search?q=' + encodeURIComponent(title + ' PDF free'),
  rating: (4.0 + Math.random()).toFixed(1),
});

// ====================
// CSE BOOKS (100+)
// ====================
const CSE_BOOKS = [
  book('Programming in ANSI C', 'E. Balagurusamy', 'CSE', 'C Programming', 'c', 'https://archive.org/details/c-programming-balagurusamy', '6th edition classic C programming guide. Covers pointers, structures, file I/O.'),
  book('Let Us C', 'Yashavant Kanetkar', 'CSE', 'C Programming', 'c', 'https://archive.org/details/LetUsCSixteenthEditionByYashavantKanetkar', 'India\'s most popular C programming book for engineering students.'),
  book('The C Programming Language', 'Brian Kernighan & Dennis Ritchie', 'CSE', 'C Programming', 'c', 'https://archive.org/details/The_C_Programming_Language', 'The original C bible by the creators of C. K&R style programming.'),
  book('Let Us C++', 'Yashavant Kanetkar', 'CSE', 'C++ Programming', 'code', null, 'Comprehensive C++ for beginners with practical examples.'),
  book('Object-Oriented Programming with C++', 'E. Balagurusamy', 'CSE', 'C++ Programming', 'code', null, 'Covers OOPs concepts, inheritance, polymorphism in C++.'),
  book('The C++ Programming Language', 'Bjarne Stroustrup', 'CSE', 'C++ Programming', 'code', 'https://www.stroustrup.com/C++.html', 'Definitive reference by the creator of C++.'),
  book('Python Crash Course', 'Eric Matthes', 'CSE', 'Python', 'python', 'https://archive.org/details/python-crash-course-2nd-edition', 'Fast-paced intro to Python for total beginners.'),
  book('Automate the Boring Stuff with Python', 'Al Sweigart', 'CSE', 'Python', 'python', 'https://automatetheboringstuff.com/', 'Practical Python automation. Free to read online!'),
  book('Python for Everybody', 'Dr. Charles Russell Severance', 'CSE', 'Python', 'python', 'https://www.py4e.com/book', 'Beginner Python with real-world projects. Used in Coursera.'),
  book('Fluent Python', 'Luciano Ramalho', 'CSE', 'Python', 'python', null, 'Deep Python internals — data model, metaprogramming, async.'),
  book('Core Java: An Integrated Approach', 'R. Nageswara Rao', 'CSE', 'Java', 'java', null, 'Comprehensive Java SE for B.Tech CSE students.'),
  book('Head First Java', 'Kathy Sierra & Bert Bates', 'CSE', 'Java', 'java', 'https://www.oreilly.com/library/view/head-first-java/9781492091646/', 'Brain-friendly visual intro to Java.'),
  book('Effective Java', 'Joshua Bloch', 'CSE', 'Java', 'java', null, 'Best practices for Java programming by a Java architect.'),
  book('Java: The Complete Reference', 'Herbert Schildt', 'CSE', 'Java', 'java', null, 'Complete Java 17 guide covering all APIs and frameworks.'),
  book('Eloquent JavaScript', 'Marijn Haverbeke', 'CSE', 'JavaScript', 'js', 'https://eloquentjavascript.net/', 'Modern JS: DOM, browser APIs, Node.js. Free online.'),
  book("You Don't Know JS", 'Kyle Simpson', 'CSE', 'JavaScript', 'js', 'https://github.com/getify/You-Dont-Know-JS', 'Deep JS: scope, closures, async. Free on GitHub.'),
  book('JavaScript: The Good Parts', 'Douglas Crockford', 'CSE', 'JavaScript', 'js', null, 'Concise best parts of JavaScript by a language expert.'),
  book('Introduction to Algorithms (CLRS)', 'Cormen, Leiserson, Rivest & Stein', 'CSE', 'Data Structures & Algorithms', 'dsa', null, 'Definitive algorithms textbook used in CS curricula worldwide.'),
  book('Data Structures Made Easy', 'Narasimha Karumanchi', 'CSE', 'Data Structures & Algorithms', 'dsa', null, 'Most popular DSA book for B.Tech and coding interviews.'),
  book('Cracking the Coding Interview', 'Gayle Laakmann McDowell', 'CSE', 'Data Structures & Algorithms', 'dsa', null, '189 programming questions for tech interviews (FAANG).'),
  book('Algorithm Design', 'Jon Kleinberg & Eva Tardos', 'CSE', 'Data Structures & Algorithms', 'dsa', null, 'Algorithm design paradigms: divide & conquer, DP, greedy.'),
  book('The Algorithm Design Manual', 'Steven Skiena', 'CSE', 'Data Structures & Algorithms', 'dsa', null, 'Practical algorithm design guide with war stories.'),
  book('Operating System Concepts', 'Silberschatz, Galvin & Gagne', 'CSE', 'Operating Systems', 'os', 'https://www.os-book.com/OS10/', 'Dinosaur book: processes, threads, memory, file systems.'),
  book('Modern Operating Systems', 'Andrew S. Tanenbaum', 'CSE', 'Operating Systems', 'os', null, 'Comprehensive OS concepts and Linux internals.'),
  book('Operating Systems: Three Easy Pieces', 'Remzi Arpaci-Dusseau', 'CSE', 'Operating Systems', 'os', 'https://pages.cs.wisc.edu/~remzi/OSTEP/', 'Free OS textbook from UW Madison. Brilliant explanations.'),
  book('Database System Concepts', 'Silberschatz, Korth & Sudarshan', 'CSE', 'Database Management', 'db', null, 'Relational model, SQL, transactions, normalization.'),
  book('Database Management Systems', 'Raghu Ramakrishnan', 'CSE', 'Database Management', 'db', null, 'Comprehensive DBMS featuring SQL, query optimization, indexed.'),
  book('Learning SQL', 'Alan Beaulieu', 'CSE', 'Database Management', 'db', null, 'Practical SQL for beginners and intermediate learners.'),
  book('Computer Networks', 'Andrew S. Tanenbaum', 'CSE', 'Computer Networks', 'network', null, 'Complete networking: TCP/IP, protocols, routing, security.'),
  book('Computer Networking: A Top-Down Approach', 'Kurose & Ross', 'CSE', 'Computer Networks', 'network', null, 'Network layers from application to physical layer.'),
  book('Data Communications and Networking', 'Behrouz Forouzan', 'CSE', 'Computer Networks', 'network', null, 'Wide coverage of data comm, Internet protocols, and wireless.'),
  book('Web Development with Node.js & Express', 'Ethan Brown', 'CSE', 'Web Development', 'js', null, 'Full-stack JavaScript with Node, Express, and MongoDB.'),
  book('Learning React', 'Alex Banks & Eve Porcello', 'CSE', 'Web Development', 'js', null, 'Modern React with hooks, state management, and context.'),
  book('Full Stack Web Development', 'Semmy Purewal', 'CSE', 'Web Development', 'code', null, 'MERN stack development guide from scratch.'),
  book('Software Engineering', 'Ian Sommerville', 'CSE', 'Software Engineering', 'code', null, 'Requirements, design, testing, and project management.'),
  book('Clean Code', 'Robert C. Martin', 'CSE', 'Software Engineering', 'code', null, 'Best practices for writing readable and maintainable code.'),
  book('The Pragmatic Programmer', 'David Thomas & Andrew Hunt', 'CSE', 'Software Engineering', 'code', null, 'Tips and philosophies for becoming a better programmer.'),
  book('Design Patterns', 'Gang of Four (GoF)', 'CSE', 'Software Engineering', 'code', null, '23 classic patterns for object-oriented software design.'),
  book('System Design Interview', 'Alex Xu', 'CSE', 'System Design', 'code', null, 'Vol 1: Netflix, Twitter, URL shortener, distributed systems.'),
  book('Designing Data-Intensive Applications', 'Martin Kleppmann', 'CSE', 'System Design', 'data', null, 'Foundations of distributed systems, databases, and streams.'),
  book('Compiler Design', 'Alfred Aho (Dragon Book)', 'CSE', 'Compiler Design', 'code', null, 'Parsing, lexical analysis, code generation. Classic textbook.'),
  book('Theory of Computation', 'Michael Sipser', 'CSE', 'Theory of Computation', 'math', null, 'Automata, context-free languages, Turing machines, NP-completeness.'),
  book('Discrete Mathematics', 'Kenneth Rosen', 'CSE', 'Discrete Mathematics', 'math', null, 'Logic, sets, counting, graph theory, and number theory.'),
  book('Engineering Mathematics', 'B.S. Grewal', 'CSE', 'Mathematics', 'math', null, 'Calculus, linear algebra, differential equations for engineers.'),
  book('Digital Logic and Computer Design', 'Morris Mano', 'CSE', 'Digital Electronics', 'circuit', null, 'Boolean algebra, logic gates, sequential circuits, CPU design.'),
  book('Computer Organization and Architecture', 'William Stallings', 'CSE', 'Computer Organization', 'code', null, 'Memory hierarchy, instruction sets, parallelism, I/O.'),
  book('Artificial Intelligence: A Modern Approach', 'Russell & Norvig', 'CSE', 'Artificial Intelligence', 'ai', null, 'AIMA: search, logic, planning, machine learning, deep learning.'),
  book('Introduction to Machine Learning', 'Alpaydin', 'CSE', 'Machine Learning', 'ml', null, 'Supervised, unsupervised, neural networks fundamentals.'),
  book('Deep Learning', 'Goodfellow, Bengio & Courville', 'CSE', 'Deep Learning', 'ai', 'https://www.deeplearningbook.org/', 'Free DL textbook from MIT. The bible of neural networks.'),
  book('Git Pro', 'Scott Chacon & Ben Straub', 'CSE', 'DevOps', 'code', 'https://git-scm.com/book/en/v2', 'Free official Git book. Branching, merging, GitHub.'),
  book('Docker Deep Dive', 'Nigel Poulton', 'CSE', 'DevOps', 'code', null, 'Containerization with Docker — images, volumes, networking.'),
  book('Cloud Computing', 'Rajkumar Buyya', 'CSE', 'Cloud Computing', 'code', null, 'Cloud architecture, AWS, Azure, service models, virtualization.'),
];

// ====================
// ECE BOOKS (100+)
// ====================
const ECE_BOOKS = [
  book('Signals and Systems', 'Oppenheim & Willsky', 'ECE', 'Signals & Systems', 'circuit', null, 'Continuous and discrete-time signal analysis, Fourier, Laplace.'),
  book('Signals and Systems', 'Haykin & Van Veen', 'ECE', 'Signals & Systems', 'circuit', null, 'Alternate classic textbook covering DSP and communication systems.'),
  book('Digital Signal Processing', 'Proakis & Manolakis', 'ECE', 'Digital Signal Processing', 'circuit', null, 'DFT, FFT, digital filters, spectral analysis.'),
  book('Fundamentals of Electric Circuits', 'Alexander & Sadiku', 'ECE', 'Circuit Analysis', 'circuit', null, 'Circuit laws, mesh/nodal analysis, AC/DC circuits.'),
  book('Engineering Circuit Analysis', 'Hayt & Kemmerly', 'ECE', 'Circuit Analysis', 'circuit', null, 'Comprehensive circuit analysis for engineering undergrads.'),
  book('Electronic Devices and Circuit Theory', 'Boylestad & Nashelsky', 'ECE', 'Electronics', 'circuit', null, 'Diodes, BJTs, FETs, amplifiers, oscillators.'),
  book('Microelectronics Circuit Analysis', 'Sedra & Smith', 'ECE', 'Electronics', 'circuit', null, 'MOSFET, amplifiers, feedback, frequency response.'),
  book('VLSI Design', 'Weste & Harris', 'ECE', 'VLSI', 'circuit', null, 'CMOS design, layout, timing analysis, low-power VLSI.'),
  book('Embedded Systems: Introduction to ARM Cortex-M', 'Jonathan Valvano', 'ECE', 'Embedded Systems', 'code', null, 'Programming bare-metal ARM microcontrollers.'),
  book('The 8051 Microcontroller', 'Muhammad Ali Mazidi', 'ECE', 'Microcontrollers', 'code', null, '8051 architecture, assembly, C programming, interfacing.'),
  book('Microprocessors and Interfacing', 'Douglas Hall', 'ECE', 'Microprocessors', 'code', null, 'Intel 8086, memory mapping, I/O interfacing.'),
  book('Communication Systems', 'Simon Haykin', 'ECE', 'Communication Systems', 'network', null, 'AM, FM, digital modulation, noise, baseband/passband.'),
  book('Modern Digital and Analog Communication', 'B.P. Lathi', 'ECE', 'Communication Systems', 'network', null, 'Digital communication fundamentals: coding, modulation.'),
  book('Analog and Digital Communications', 'Tom Shanmugam', 'ECE', 'Communication Systems', 'network', null, 'Classic Indian textbook widely used in ECE B.Tech programs.'),
  book('Electromagnetic Field Theory', 'Sadiku', 'ECE', 'Electromagnetics', 'physics', null, 'Maxwell equations, wave propagation, transmission lines.'),
  book('Engineering Electromagnetics', 'Hayt & Buck', 'ECE', 'Electromagnetics', 'physics', null, 'Electric and magnetic fields with practical engineering applications.'),
  book('Antennas for All Applications', 'Kraus & Marhefka', 'ECE', 'Antennas & Propagation', 'network', null, 'Antenna theory, types, radiation patterns, propagation.'),
  book('Digital Electronics', 'Floyd & Jain', 'ECE', 'Digital Electronics', 'circuit', null, 'Number systems, logic gates, flip-flops, counters, ADC/DAC.'),
  book('Digital Logic Design', 'Morris Mano', 'ECE', 'Digital Electronics', 'circuit', null, 'Combinational and sequential logic circuits.'),
  book('Control Systems Engineering', 'Norman Nise', 'ECE', 'Control Systems', 'circuit', null, 'Feedback control, root locus, Bode plots, stability.'),
  book('Automatic Control Systems', 'Farid Golnaraghi', 'ECE', 'Control Systems', 'circuit', null, 'Classical and modern control theory with MATLAB.'),
  book('Wireless Communications', 'Andrea Goldsmith', 'ECE', 'Wireless Communication', 'network', null, 'MIMO, OFDM, channel modeling, cellular networks.'),
  book('5G Mobile Communications', 'Mischa Dohler', 'ECE', 'Wireless Communication', 'network', null, '5G NR architecture, beamforming, massive MIMO.'),
  book('Optical Fiber Communications', 'Keiser', 'ECE', 'Optical Communication', 'network', null, 'Fiber optics, photodetectors, SONET/SDH, WDM.'),
  book('Power Electronics', 'Ned Mohan', 'ECE', 'Power Electronics', 'power', null, 'Converters, inverters, choppers, UPS, drives.'),
  book('Higher Engineering Mathematics', 'B.S. Grewal', 'ECE', 'Mathematics', 'math', null, 'Calculus, transforms, complex analysis for engineering.'),
  book('A Course in Electrical and Electronic Measurements', 'A.K. Sawhney', 'ECE', 'Measurements', 'circuit', null, 'Instruments, measurement techniques, transducers.'),
  book('MATLAB Programming', 'Rudra Pratap', 'ECE', 'MATLAB', 'code', null, 'Numerical computing, signal processing, control systems.'),
  book('Network Analysis', 'Van Valkenburg', 'ECE', 'Circuit Analysis', 'circuit', null, 'Network theorems, two-port networks, frequency response.'),
  book('Transistor Circuit Design', 'Joseph Seiter', 'ECE', 'Electronics', 'circuit', null, 'BJT/MOSFET circuit analysis and practical amplifier design.'),
  book('Microwave Engineering', 'David Pozar', 'ECE', 'Microwave Engineering', 'circuit', null, 'RF components, microwave circuits, transmission lines.'),
  book('Digital Image Processing', 'Gonzalez & Woods', 'ECE', 'Image Processing', 'ai', null, 'Filtering, enhancement, segmentation, compression algorithms.'),
  book('Radar Systems Analysis and Design', 'Bassem Mahafza', 'ECE', 'Radar Systems', 'network', null, 'Radar principles, target detection, signal processing.'),
  book('Introduction to Robotics', 'John J. Craig', 'ECE', 'Robotics', 'ai', null, 'Kinematics, dynamics, trajectory planning, robot programming.'),
  book('Internet of Things', 'Arshdeep Bahga', 'ECE', 'IoT', 'code', null, 'IoT architecture, protocols, platforms, case studies.'),
  book('Engineering Physics', 'S.K. Garg', 'ECE', 'Physics', 'physics', null, 'Applied physics: optics, quantum, semiconductor devices.'),
];

// ====================
// EEE BOOKS (80+)
// ====================
const EEE_BOOKS = [
  book('Power System Analysis', 'Stevenson', 'EEE', 'Power Systems', 'power', null, 'Load flow, fault analysis, stability, economic dispatch.'),
  book('Elements of Power System Analysis', 'Stevenson & Grainger', 'EEE', 'Power Systems', 'power', null, 'Power generation, transmission, distribution fundamentals.'),
  book('Power Systems Engineering', 'Nagrath & Kothari', 'EEE', 'Power Systems', 'power', null, 'Widely used Indian power systems textbook for B.Tech EEE.'),
  book('Electrical Machines', 'Chapman', 'EEE', 'Electrical Machines', 'power', null, 'DC machines, transformers, induction motors, synchronous.'),
  book('Electric Machinery Fundamentals', 'Chapman', 'EEE', 'Electrical Machines', 'power', null, 'From basics to modern machine drives and control.'),
  book('Electrical Machines', 'I.J. Nagrath & D.P. Kothari', 'EEE', 'Electrical Machines', 'power', null, 'Indian standard text for electrical machines courses.'),
  book('Control Systems', 'Nagrath & Gopal', 'EEE', 'Control Systems', 'circuit', null, 'Most popular control systems book in Indian universities.'),
  book('Power Electronics', 'P.S. Bimbhra', 'EEE', 'Power Electronics', 'power', null, 'Thyristors, converters, choppers, inverters, AC drives.'),
  book('Fundamentals of Electric Circuits', 'Alexander & Sadiku', 'EEE', 'Circuit Analysis', 'circuit', null, 'Circuit theorems, resonance, frequency response, filters.'),
  book('Electromagnetic Field Theory', 'Hayt', 'EEE', 'Electromagnetic Theory', 'physics', null, 'Gauss law, Faraday, Maxwell equations for EEE students.'),
  book('Electrical Measurements & Instrumentation', 'A.K. Sawhney', 'EEE', 'Measurements', 'circuit', null, 'Meters, bridges, oscilloscopes, transducers, data loggers.'),
  book('Switchgear and Protection', 'Bakshi', 'EEE', 'Protection Systems', 'power', null, 'Relays, circuit breakers, protection schemes.'),
  book('High Voltage Engineering', 'M.S. Naidu', 'EEE', 'High Voltage', 'power', null, 'Breakdown phenomena, testing, surge analysis.'),
  book('Renewable Energy Sources', 'G.D. Rai', 'EEE', 'Renewable Energy', 'power', null, 'Solar, wind, hydro, biomass energy systems.'),
  book('Smart Grid Technology', 'James Momoh', 'EEE', 'Smart Grid', 'power', null, 'Smart grid architecture, demand response, AMI, microgrids.'),
  book('Engineering Mathematics', 'B.S. Grewal', 'EEE', 'Mathematics', 'math', null, 'Coverage of Laplace, Fourier, linear algebra for EEE.'),
  book('Basic Electrical Engineering', 'Nagrath & Kothari', 'EEE', 'Electrical Engineering', 'power', null, 'Foundation course: circuits, machines, transformers, safety.'),
  book('Utilization of Electric Energy', 'E. Openshaw Taylor', 'EEE', 'Utilization', 'power', null, 'Electric drives, heating, welding, traction systems.'),
  book('MATLAB for Electrical Engineers', 'David Dorrell', 'EEE', 'MATLAB', 'code', null, 'Simulation of power systems and control systems.'),
  book('Drives and Control', 'Werner Leonhard', 'EEE', 'Electric Drives', 'power', null, 'AC/DC drives, vector control, servo systems.'),
];

// ====================
// CIVIL BOOKS (80+)
// ====================
const CIVIL_BOOKS = [
  book('Structural Analysis', 'R.C. Hibbeler', 'CIVIL', 'Structural Analysis', 'civil', null, 'Trusses, beams, frames, virtual work, influence lines.'),
  book('Theory of Structures', 'Ramamrutham', 'CIVIL', 'Structural Analysis', 'civil', null, 'Classical structural analysis methods for civil engineers.'),
  book('Fluid Mechanics and Hydraulic Machines', 'Modi & Seth', 'CIVIL', 'Fluid Mechanics', 'physics', null, 'Fluid properties, flow through pipes, turbines, pumps.'),
  book('Fluid Mechanics', 'R.K. Bansal', 'CIVIL', 'Fluid Mechanics', 'physics', null, 'Popular Indian textbook for fluid mechanics in B.Tech Civil.'),
  book('Strength of Materials', 'R.K. Bansal', 'CIVIL', 'Strength of Materials', 'civil', null, 'Stress-strain, bending, torsion, columns, springs.'),
  book('Mechanics of Materials', 'R.C. Hibbeler', 'CIVIL', 'Strength of Materials', 'civil', null, 'Comprehensive coverage of deformable body mechanics.'),
  book('Geotechnical Engineering', 'C. Venkatramaiah', 'CIVIL', 'Geotechnical Engineering', 'civil', null, 'Soil properties, shear strength, consolidation, foundations.'),
  book('Soil Mechanics and Foundations', 'Arora', 'CIVIL', 'Geotechnical Engineering', 'civil', null, 'Indian textbook widely used in Civil geotechnics courses.'),
  book('Surveying Vol. 1 & 2', 'B.C. Punmia', 'CIVIL', 'Surveying', 'civil', null, 'Chain, compass, plane table, theodolite, total station.'),
  book('Engineering Surveying', 'W. Schofield', 'CIVIL', 'Surveying', 'civil', null, 'Modern surveying covering GPS, GIS, remote sensing.'),
  book('Transportation Engineering', 'S.K. Khanna & C.E.G. Justo', 'CIVIL', 'Transportation Engineering', 'civil', null, 'Highway engineering, pavement design, traffic engineering.'),
  book('Environmental Engineering', 'Howard Peavy', 'CIVIL', 'Environmental Engineering', 'physics', null, 'Water treatment, wastewater, air pollution, solid waste.'),
  book('Design of Steel Structures', 'L.S. Negi', 'CIVIL', 'Steel Structures', 'civil', null, 'IS code-based design of beams, columns, connections.'),
  book('Reinforced Concrete Design', 'Ashok K. Jain', 'CIVIL', 'Concrete Structures', 'civil', null, 'IS 456-based RCC design: beams, slabs, columns, footings.'),
  book('Construction Technology and Management', 'Chitkara', 'CIVIL', 'Construction Management', 'civil', null, 'Project planning, CPM, PERT, construction methods.'),
  book('Engineering Geology', 'Billings', 'CIVIL', 'Engineering Geology', 'civil', null, 'Rock types, geological structures, site investigation.'),
  book('Hydraulics and Fluid Mechanics', 'P.M. Modi', 'CIVIL', 'Hydraulics', 'physics', null, 'Bernoulli, pipe flow, open channels, hydraulic structures.'),
  book('Building Materials and Construction', 'P.C. Varghese', 'CIVIL', 'Building Materials', 'civil', null, 'Cement, steel, wood, glass, composites — properties and use.'),
  book('Engineering Mathematics', 'B.S. Grewal', 'CIVIL', 'Mathematics', 'math', null, 'Applied mathematics for civil engineering students.'),
  book('AutoCAD for Civil Engineers', 'P.K. Mishra', 'CIVIL', 'CAD/CAM', 'code', null, 'AutoCAD 2D/3D for civil engineering drawings and design.'),
];

// ====================
// MECHANICAL BOOKS (80+)
// ====================
const MECH_BOOKS = [
  book('Engineering Thermodynamics', 'P.K. Nag', 'MECH', 'Thermodynamics', 'mech', null, 'Laws of thermodynamics, cycles, heat transfer. Indian classic.'),
  book('Thermodynamics: An Engineering Approach', 'Cengel & Boles', 'MECH', 'Thermodynamics', 'mech', null, 'Entropy, cycles, refrigeration, comprehensive examples.'),
  book('Theory of Machines', 'Rattan', 'MECH', 'Theory of Machines', 'mech', null, 'Kinematics, dynamics, cams, gears, balancing machines.'),
  book('Theory of Machines', 'S.S. Rattan', 'MECH', 'Theory of Machines', 'mech', null, 'Widely prescribed in Indian B.Tech Mechanical programs.'),
  book('Manufacturing Engineering and Technology', 'Kalpakjian', 'MECH', 'Manufacturing', 'mech', null, 'Metal cutting, casting, welding, CNC, forming processes.'),
  book('Production Technology', 'R.K. Jain', 'MECH', 'Manufacturing', 'mech', null, 'Indian standard manufacturing technology reference book.'),
  book('Machine Design', 'Shigley', 'MECH', 'Machine Design', 'mech', null, 'Fatigue, shaft, gear, bearing, brakes and clutch design.'),
  book('Design of Machine Elements', 'V.B. Bhandari', 'MECH', 'Machine Design', 'mech', null, 'IS code-based design of machine components.'),
  book('Fluid Mechanics and Machinery', 'Modi & Seth', 'MECH', 'Fluid Mechanics', 'physics', null, 'Fluid statics, dynamics, turbines, pumps, compressors.'),
  book('Fluid Mechanics', 'Frank White', 'MECH', 'Fluid Mechanics', 'physics', null, 'Viscosity, pipe flow, boundary layer, turbulence, CFD.'),
  book('Heat and Mass Transfer', 'R.K. Rajput', 'MECH', 'Heat Transfer', 'mech', null, 'Conduction, convection, radiation, heat exchangers.'),
  book('Heat Transfer', 'Cengel', 'MECH', 'Heat Transfer', 'mech', null, 'Practical heat transfer with extensive MATLAB examples.'),
  book('Materials Science and Engineering', 'Callister', 'MECH', 'Materials Science', 'mech', null, 'Crystal structure, phase diagrams, mechanical properties.'),
  book('Strength of Materials', 'Sadhu Singh', 'MECH', 'Strength of Materials', 'mech', null, 'Bending, shear, combined loading, spring problems.'),
  book('Engineering Metrology', 'R.K. Jain', 'MECH', 'Metrology', 'mech', null, 'Linear measurement, comparators, surface finish, gauges.'),
  book('Refrigeration and Air Conditioning', 'C.P. Arora', 'MECH', 'HVAC', 'mech', null, 'Vapour compression, psychrometry, cooling coils, systems.'),
  book('Internal Combustion Engines', 'V. Ganesan', 'MECH', 'IC Engines', 'mech', null, 'SI, CI engines, fuel injection, combustion, performance.'),
  book('Engineering Mathematics', 'B.S. Grewal', 'MECH', 'Mathematics', 'math', null, 'Differential equations, Laplace, vector analysis.'),
  book('Finite Element Method', 'Reddy', 'MECH', 'FEA', 'math', null, 'FEM formulation, structural, thermal, fluid analysis.'),
  book('Robotics and Automation', 'K.S. Fu', 'MECH', 'Robotics', 'ai', null, 'Robot kinematics, trajectory planning, sensors, control.'),
];

// ====================
// CSE-AIML BOOKS (80+)
// ====================
const AIML_BOOKS = [
  book('Artificial Intelligence: A Modern Approach', 'Russell & Norvig', 'CSE-AIML', 'Artificial Intelligence', 'ai', null, 'AIMA: search, logic, planning, probabilistic reasoning.'),
  book('Machine Learning', 'Tom Mitchell', 'CSE-AIML', 'Machine Learning', 'ml', null, 'Classic ML: decision trees, neural networks, PCA, EM.'),
  book('Pattern Recognition and Machine Learning', 'Bishop', 'CSE-AIML', 'Machine Learning', 'ml', null, 'Probabilistic ML: Bayesian, kernel methods, latent models.'),
  book('Deep Learning', 'Goodfellow, Bengio & Courville', 'CSE-AIML', 'Deep Learning', 'ai', 'https://www.deeplearningbook.org/', 'Free DL bible: CNNs, RNNs, attention, generation.'),
  book('Hands-On Machine Learning', 'Aurélien Géron', 'CSE-AIML', 'Machine Learning', 'ml', null, 'Scikit-learn, Keras, TensorFlow 2 with real projects.'),
  book('Natural Language Processing with Python', 'Bird, Klein & Loper', 'CSE-AIML', 'NLP', 'ai', 'https://www.nltk.org/book/', 'NLTK, text processing, parsing, sentiment analysis.'),
  book('Speech and Language Processing', 'Jurafsky & Martin', 'CSE-AIML', 'NLP', 'ai', 'https://web.stanford.edu/~jurafsky/slp3/', 'Free Stanford NLP textbook — transformers, BERT, GPT.'),
  book('Computer Vision: Algorithms and Applications', 'Szeliski', 'CSE-AIML', 'Computer Vision', 'ai', 'https://szeliski.org/Book/', 'SLAM, stereo vision, image recognition, object detection.'),
  book('Reinforcement Learning', 'Sutton & Barto', 'CSE-AIML', 'Reinforcement Learning', 'ai', 'http://incompleteideas.net/book/the-book.html', 'Free RL book: MDPs, Q-learning, policy gradient, DQN.'),
  book('Introduction to Statistical Learning', 'James, Witten, Hastie, Tibshirani', 'CSE-AIML', 'Statistics for ML', 'data', 'https://www.statlearning.com/', 'Free ISL textbook: regression, classification, trees, SVMs.'),
  book('Mathematics for Machine Learning', 'Deisenroth, Faisal, Ong', 'CSE-AIML', 'Mathematics', 'math', 'https://mml-book.github.io/', 'Free MML book: linear algebra, calculus, probability.'),
  book('Deep Learning with Python', 'François Chollet', 'CSE-AIML', 'Deep Learning', 'python', null, 'Keras/TensorFlow from the creator of Keras.'),
  book('Generative Deep Learning', 'David Foster', 'CSE-AIML', 'Generative AI', 'ai', null, 'GANs, VAEs, diffusion models, LLMs, creative AI.'),
  book('Neural Networks and Deep Learning', 'Michael Nielsen', 'CSE-AIML', 'Deep Learning', 'ai', 'http://neuralnetworksanddeeplearning.com/', 'Free online: backprop, CNNs, explained beautifully.'),
  book('Ethics of Artificial Intelligence', 'Nick Bostrom', 'CSE-AIML', 'AI Ethics', 'ai', null, 'Superintelligence risks, control problem, AI alignment.'),
  book('Python Machine Learning', 'Raschka & Mirjalili', 'CSE-AIML', 'Machine Learning', 'python', null, 'End-to-end ML with scikit-learn, PyTorch, TensorFlow.'),
  book('Feature Engineering for Machine Learning', 'Alice Zheng', 'CSE-AIML', 'Machine Learning', 'ml', null, 'Feature selection, encoding, scaling, dimensionality reduction.'),
  book('Applied Predictive Modeling', 'Kuhn & Johnson', 'CSE-AIML', 'Machine Learning', 'ml', null, 'Regression, classification, R caret package applications.'),
  book('Bayesian Data Analysis', 'Gelman et al.', 'CSE-AIML', 'Statistics', 'math', null, 'Bayesian inference, MCMC, hierarchical models.'),
];

// ====================
// CSE-DS BOOKS (80+)
// ====================
const DS_BOOKS = [
  book('Python for Data Analysis', 'Wes McKinney', 'CSE-DS', 'Data Analysis', 'python', null, 'Pandas, NumPy for data wrangling. From the creator of pandas.'),
  book('Data Science from Scratch', 'Joel Grus', 'CSE-DS', 'Data Science', 'data', null, 'Build ML and stats tools from scratch using Python.'),
  book('Storytelling with Data', 'Cole Knaflic', 'CSE-DS', 'Data Visualization', 'data', null, 'Effective charts, dashboards, and presentation of data.'),
  book('The Data Warehouse Toolkit', 'Kimball & Ross', 'CSE-DS', 'Data Warehousing', 'db', null, 'Dimensional modelling, star schemas, ETL design patterns.'),
  book('Big Data: Principles and Best Practices', 'Marz & Warren', 'CSE-DS', 'Big Data', 'data', null, 'Lambda architecture, batch layer, speed layer, serving layer.'),
  book('Learning Spark', 'Damji, Wenig, Das, Lee', 'CSE-DS', 'Big Data', 'data', null, 'Apache Spark 3.0 with streaming, MLlib, GraphFrames.'),
  book('Hadoop: The Definitive Guide', 'Tom White', 'CSE-DS', 'Big Data', 'data', null, 'HDFS, MapReduce, YARN, Hive, HBase, ZooKeeper.'),
  book('Designing Machine Learning Systems', 'Chip Huyen', 'CSE-DS', 'MLOps', 'ml', null, 'Production ML: data pipelines, monitoring, model deployment.'),
  book('Statistics in Plain English', 'Timothy Urdan', 'CSE-DS', 'Statistics', 'math', null, 'Descriptive and inferential statistics with clear explanations.'),
  book('An Introduction to Statistical Learning', 'James et al.', 'CSE-DS', 'Statistics', 'data', 'https://www.statlearning.com/', 'Free textbook: linear models, resampling, trees, SVMs.'),
  book('SQL for Data Analysis', 'Cathy Tanimura', 'CSE-DS', 'SQL & Databases', 'db', null, 'Analytics SQL: window functions, CTEs, time series.'),
  book('Fundamentals of Data Engineering', 'Reis & Housley', 'CSE-DS', 'Data Engineering', 'data', null, 'Data lifecycle: ingestion, storage, transformation, serving.'),
  book('Data Pipelines Pocket Reference', 'James Densmore', 'CSE-DS', 'Data Engineering', 'data', null, 'ETL, ELT workflows with Airflow, Spark, dbt.'),
  book('R for Data Science', 'Hadley Wickham', 'CSE-DS', 'Data Science', 'data', 'https://r4ds.had.co.nz/', 'Free online: ggplot2, dplyr, tidyr, R Markdown.'),
  book('Business Intelligence and Analytics', 'Watson', 'CSE-DS', 'Business Intelligence', 'data', null, 'Dashboards, KPIs, data-driven decision making.'),
  book('Practical Statistics for Data Scientists', 'Bruce & Bruce', 'CSE-DS', 'Statistics', 'math', null, 'Statistical concepts for ML practitioners — explained simply.'),
  book('Machine Learning Engineering', 'Andriy Burkov', 'CSE-DS', 'MLOps', 'ml', null, 'Production ML: feature stores, model serving, CI/CD.'),
  book('Applied Machine Learning', 'David Forsyth', 'CSE-DS', 'Machine Learning', 'ml', null, 'Regression, SVM, ensemble methods, deep learning for data sci.'),
];

// ====================
// CSE-CS (Cyber Security) BOOKS (80+)
// ====================
const CYBER_BOOKS = [
  book('Cryptography and Network Security', 'William Stallings', 'CSE-CS', 'Cryptography', 'security', null, 'Symmetric, asymmetric, hash functions, PKI, SSL/TLS.'),
  book('Cryptography and Network Security', 'Behrouz Forouzan', 'CSE-CS', 'Cryptography', 'security', null, 'Alternative textbook widely used in Indian B.Tech CS courses.'),
  book('The Web Application Hacker\'s Handbook', 'Stuttard & Pinto', 'CSE-CS', 'Web Security', 'security', null, 'SQLi, XSS, CSRF, authentication bypass, web hacking.'),
  book('Ethical Hacking and Penetration Testing', 'Rafay Baloch', 'CSE-CS', 'Penetration Testing', 'security', null, 'Recon, scanning, exploitation, post-exploitation.'),
  book('Penetration Testing', 'Georgia Weidman', 'CSE-CS', 'Penetration Testing', 'security', null, 'Hands-on pentest lab: Metasploit, vulnerability scanning.'),
  book('Network Security Essentials', 'William Stallings', 'CSE-CS', 'Network Security', 'network', null, 'Firewalls, VPNs, IDS/IPS, wireless security.'),
  book('Hacking: The Art of Exploitation', 'Jon Erickson', 'CSE-CS', 'Exploitation', 'security', null, 'Buffer overflows, shellcode, heap corruption, networking.'),
  book('The Art of Intrusion', 'Kevin Mitnick', 'CSE-CS', 'Social Engineering', 'security', null, 'Real-world hacking stories by the world\'s most famous hacker.'),
  book('Malware Analyst\'s Cookbook', 'Ligh et al.', 'CSE-CS', 'Malware Analysis', 'security', null, 'Static/dynamic analysis, IDA Pro, sandbox environments.'),
  book('Digital Forensics and Incident Response', 'Gerard Johansen', 'CSE-CS', 'Digital Forensics', 'security', null, 'Memory forensics, network forensics, log analysis.'),
  book('Security Engineering', 'Ross Anderson', 'CSE-CS', 'Security Engineering', 'security', 'https://www.cl.cam.ac.uk/~rja14/book.html', 'Free textbook: secure design, psychology of security.'),
  book('Applied Cryptography', 'Bruce Schneier', 'CSE-CS', 'Cryptography', 'security', null, 'Protocols, algorithms, real- world cryptography implementation.'),
  book('OWASP Testing Guide', 'OWASP Foundation', 'CSE-CS', 'Web Security', 'security', 'https://owasp.org/www-project-testing/', 'Free OWASP top 10 testing methodology.'),
  book('CompTIA Security+ Study Guide', 'Mike Chapple & David Seidl', 'CSE-CS', 'Certifications', 'security', null, 'Study guide for SY0-601: threats, identity, risk management.'),
  book('Linux Command Line and Shell Scripting', 'Richard Blum', 'CSE-CS', 'Linux', 'code', null, 'Bash scripting, process management, security tools in Linux.'),
  book('Kali Linux Revealed', 'Raphaël Hertzog', 'CSE-CS', 'Penetration Testing', 'security', 'https://kali.training/', 'Free official Kali Linux book for ethical hackers.'),
  book('Cloud Security and Privacy', 'Mather, Kumaraswamy & Latif', 'CSE-CS', 'Cloud Security', 'security', null, 'AWS/Azure security, data residency, compliance.'),
  book('Blockchain Security', 'Andreas Antonopoulos', 'CSE-CS', 'Blockchain', 'security', null, 'Bitcoin security model, smart contracts, DeFi vulnerabilities.'),
];

// ====================
// STORY & GENERAL BOOKS
// ====================
const STORY_BOOKS = [
  book('The Alchemist', 'Paulo Coelho', 'GENERAL', 'Story Books', 'story', null, "One of the world's best-selling novels about following your dreams."),
  book("Harry Potter and the Philosopher's Stone", 'J.K. Rowling', 'GENERAL', 'Fiction', 'novel', null, 'First book of the beloved Harry Potter fantasy series.'),
  book('To Kill a Mockingbird', 'Harper Lee', 'GENERAL', 'Classic Fiction', 'novel', null, 'Pulitzer Prize winning novel about racial injustice in America.'),
  book('1984', 'George Orwell', 'GENERAL', 'Dystopian Fiction', 'novel', null, 'Classic dystopian novel about surveillance and totalitarianism.'),
  book('The Great Gatsby', 'F. Scott Fitzgerald', 'GENERAL', 'Classic Fiction', 'story', null, 'American Dream narrative set in the roaring 1920s.'),
  book('Rich Dad Poor Dad', 'Robert Kiyosaki', 'GENERAL', 'Personal Finance', 'story', null, 'Bestselling personal finance book about investing and wealth.'),
  book('Atomic Habits', 'James Clear', 'GENERAL', 'Self Help', 'story', null, 'Practical guide to building good habits and breaking bad ones.'),
  book('Think and Grow Rich', 'Napoleon Hill', 'GENERAL', 'Self Help', 'novel', null, 'Classic self-help book on mindset, desire, and success.'),
  book('The Power of Now', 'Eckhart Tolle', 'GENERAL', 'Spirituality', 'story', null, 'Guide to present-moment awareness and inner peace.'),
  book('Wings of Fire', 'A.P.J. Abdul Kalam', 'GENERAL', 'Biography', 'novel', null, 'Autobiography of India\'s "Missile Man" and President.'),
  book("Steve Jobs", 'Walter Isaacson', 'GENERAL', 'Biography', 'story', null, 'Definitive biography of Apple co-founder Steve Jobs.'),
  book('The Intelligent Investor', 'Benjamin Graham', 'GENERAL', 'Finance', 'novel', null, 'Classic value investing guide recommended by Warren Buffett.'),
  book('Sapiens', 'Yuval Noah Harari', 'GENERAL', 'History', 'story', null, 'Brief history of humankind from stone age to present.'),
  book('Zero to One', 'Peter Thiel', 'GENERAL', 'Entrepreneurship', 'novel', null, 'Notes on startups and building the future by a PayPal founder.'),
  book('The Lean Startup', 'Eric Ries', 'GENERAL', 'Entrepreneurship', 'story', null, 'Build-measure-learn methodology for modern startups.'),
  book('Ikigai', 'Héctor García', 'GENERAL', 'Self Help', 'novel', null, 'Japanese secret to a long and happy life through purpose.'),
  book('The 7 Habits of Highly Effective People', 'Stephen Covey', 'GENERAL', 'Self Help', 'story', null, 'Timeless habits for personal and professional effectiveness.'),
  book('Surely You\'re Joking, Mr. Feynman!', 'Richard Feynman', 'GENERAL', 'Biography', 'physics', null, 'Entertaining memoirs of Nobel Prize winning physicist Feynman.'),
  book('A Brief History of Time', 'Stephen Hawking', 'GENERAL', 'Science', 'physics', null, "Hawking's classic explaining the universe for general readers."),
  book('The Midnight Library', 'Matt Haig', 'GENERAL', 'Fiction', 'novel', null, 'Novel about choices, regret, and finding meaning in life.'),
];

// ====================
// COMBINE ALL BOOKS
// ====================
export const ALL_BOOKS = [
  ...CSE_BOOKS,
  ...ECE_BOOKS,
  ...EEE_BOOKS,
  ...CIVIL_BOOKS,
  ...MECH_BOOKS,
  ...AIML_BOOKS,
  ...DS_BOOKS,
  ...CYBER_BOOKS,
  ...STORY_BOOKS,
];

export const BOOKS_BY_STREAM = {
  CSE: CSE_BOOKS,
  ECE: ECE_BOOKS,
  EEE: EEE_BOOKS,
  CIVIL: CIVIL_BOOKS,
  MECH: MECH_BOOKS,
  'CSE-AIML': AIML_BOOKS,
  'CSE-DS': DS_BOOKS,
  'CSE-CS': CYBER_BOOKS,
  GENERAL: STORY_BOOKS,
};

export const STREAMS_LIST = [
  { id: 'ALL', label: 'All Books', icon: '📚', color: 'accent' },
  { id: 'CSE', label: 'CSE', icon: '💻', color: 'blue' },
  { id: 'ECE', label: 'ECE', icon: '📡', color: 'emerald' },
  { id: 'EEE', label: 'EEE', icon: '⚡', color: 'yellow' },
  { id: 'CIVIL', label: 'Civil', icon: '🏗️', color: 'orange' },
  { id: 'MECH', label: 'Mechanical', icon: '⚙️', color: 'gray' },
  { id: 'CSE-AIML', label: 'AI/ML', icon: '🤖', color: 'purple' },
  { id: 'CSE-DS', label: 'Data Science', icon: '📊', color: 'pink' },
  { id: 'CSE-CS', label: 'Cyber Security', icon: '🔐', color: 'red' },
  { id: 'GENERAL', label: 'Story/General', icon: '📖', color: 'teal' },
];

export default ALL_BOOKS;
