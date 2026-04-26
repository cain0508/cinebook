-- ============================================================
-- FULL SEED FILE — movie_ticket_booking
-- Run: mysql -u root movie_ticket_booking < seed_all.sql
-- ============================================================

-- Clear existing data (in FK-safe order)
SET FOREIGN_KEY_CHECKS = 0;
TRUNCATE TABLE RESERVATION_CINEMA;
TRUNCATE TABLE MOVIE_CINEMA;
TRUNCATE TABLE `TRANSACTION`;
TRUNCATE TABLE RESERVATION;
TRUNCATE TABLE PAYMENT;
TRUNCATE TABLE MANAGER;
TRUNCATE TABLE BRANCH;
TRUNCATE TABLE CINEMA;
TRUNCATE TABLE MOVIE;
TRUNCATE TABLE USER;
SET FOREIGN_KEY_CHECKS = 1;

-- ── 1. CINEMA ──────────────────────────────────────────────
INSERT INTO CINEMA (cinema_id, cinema_name, cinema_location, total_screens) VALUES
  (1, 'PVR IMAX',         'Connaught Place, Delhi',   8),
  (2, 'INOX Multiplex',   'Indiranagar, Bangalore',   6),
  (3, 'Cinepolis',        'Bandra West, Mumbai',      10),
  (4, 'SPI Cinemas',      'Anna Nagar, Chennai',      5),
  (5, 'Prasads IMAX',     'Banjara Hills, Hyderabad', 7),
  (6, 'Carnival Cinemas', 'Salt Lake, Kolkata',       4);

-- ── 2. BRANCH ──────────────────────────────────────────────
INSERT INTO BRANCH (bran_id, bran_location, cinema_id) VALUES
  (1, 'CP Main, Delhi',          1),
  (2, 'Rajouri Garden, Delhi',   1),
  (3, 'Indiranagar, Bangalore',  2),
  (4, 'Whitefield, Bangalore',   2),
  (5, 'Bandra West, Mumbai',     3),
  (6, 'Andheri East, Mumbai',    3),
  (7, 'Anna Nagar, Chennai',     4),
  (8, 'OMR, Chennai',            4),
  (9, 'Banjara Hills, Hyderabad',5),
  (10,'Salt Lake, Kolkata',      6);

-- ── 3. MANAGER ─────────────────────────────────────────────
INSERT INTO MANAGER (manager_id, manager_details, bran_id) VALUES
  (1, 'Rajesh Sharma — 9811001001', 1),
  (2, 'Priya Singh — 9811002002',   2),
  (3, 'Arjun Nair — 9811003003',    3),
  (4, 'Sunita Rao — 9811004004',    4),
  (5, 'Vikram Patel — 9811005005',  5),
  (6, 'Ananya Iyer — 9811006006',   6),
  (7, 'Rohit Das — 9811007007',     7),
  (8, 'Meena Pillai — 9811008008',  8),
  (9, 'Suresh Reddy — 9811009009',  9),
  (10,'Kavita Ghosh — 9811010010',  10);

-- ── 4. PAYMENT types ───────────────────────────────────────
INSERT INTO PAYMENT (payment_id, payment_type) VALUES
  (1, 'UPI'),
  (2, 'Credit Card'),
  (3, 'Debit Card'),
  (4, 'Net Banking'),
  (5, 'Cash');

-- ── 5. MOVIE ───────────────────────────────────────────────
INSERT INTO MOVIE (movie_id, description, location, showtime, date) VALUES
  (2,  'Avengers: Endgame',                 'Indiranagar, Bangalore',   '14:00:00', '2026-04-28'),
  (3,  'Avengers: Endgame',                 'Bandra West, Mumbai',      '18:30:00', '2026-04-29'),
  (4,  'Interstellar',                      'Connaught Place, Delhi',   '10:00:00', '2026-04-27'),
  (5,  'Interstellar',                      'Anna Nagar, Chennai',      '13:30:00', '2026-04-30'),
  (6,  'Inception',                         'Banjara Hills, Hyderabad', '11:00:00', '2026-04-27'),
  (7,  'Inception',                         'Salt Lake, Kolkata',       '19:00:00', '2026-05-01'),
  (8,  'The Dark Knight',                   'Connaught Place, Delhi',   '15:30:00', '2026-04-28'),
  (9,  'The Dark Knight',                   'Indiranagar, Bangalore',   '20:00:00', '2026-05-02'),
  (10, 'Oppenheimer',                       'Bandra West, Mumbai',      '09:00:00', '2026-04-28'),
  (11, 'Oppenheimer',                       'Anna Nagar, Chennai',      '12:30:00', '2026-04-29'),
  (12, 'Barbie',                            'Salt Lake, Kolkata',       '10:30:00', '2026-05-01'),
  (13, 'Barbie',                            'Banjara Hills, Hyderabad', '16:00:00', '2026-05-03'),
  (14, 'Spider-Man: No Way Home',           'Connaught Place, Delhi',   '11:30:00', '2026-04-29'),
  (15, 'Spider-Man: No Way Home',           'Indiranagar, Bangalore',   '17:30:00', '2026-05-01'),
  (16, 'Dune: Part Two',                    'Bandra West, Mumbai',      '13:00:00', '2026-05-02'),
  (17, 'Dune: Part Two',                    'Anna Nagar, Chennai',      '20:30:00', '2026-05-04'),
  (18, 'The Godfather',                     'Banjara Hills, Hyderabad', '14:30:00', '2026-04-30'),
  (19, 'Parasite',                          'Salt Lake, Kolkata',       '18:00:00', '2026-05-02'),
  (20, 'Everything Everywhere All at Once', 'Connaught Place, Delhi',   '21:00:00', '2026-05-03'),
  (21, 'The Lion King',                     'Indiranagar, Bangalore',   '10:00:00', '2026-05-05'),
  (22, 'Pushpa 2: The Rule',               'Banjara Hills, Hyderabad', '09:00:00', '2026-04-27'),
  (23, 'RRR',                               'Anna Nagar, Chennai',      '11:30:00', '2026-04-28'),
  (24, 'KGF Chapter 2',                     'Salt Lake, Kolkata',       '15:00:00', '2026-04-29'),
  (25, 'Pathaan',                           'Bandra West, Mumbai',      '17:00:00', '2026-04-30');

-- ── 6. MOVIE_CINEMA (which movie plays in which cinema) ────
INSERT INTO MOVIE_CINEMA (movie_id, cinema_id) VALUES
  (1, 1),(1, 2),(1, 3),
  (2, 2),(2, 3),
  (3, 3),(3, 1),
  (4, 1),(4, 4),
  (5, 4),(5, 5),
  (6, 5),(6, 6),
  (7, 6),(7, 2),
  (8, 1),(8, 2),
  (9, 2),(9, 3),
  (10,3),(10,4),
  (11,4),(11,5),
  (12,6),(12,5),
  (13,5),(13,6),
  (14,1),(14,3),
  (15,2),(15,4),
  (16,3),(16,5),
  (17,4),(17,6),
  (18,5),(18,1),
  (19,6),(19,2),
  (20,1),(20,6),
  (21,2),(21,3),
  (22,5),(22,6),
  (23,4),(23,1),
  (24,6),(24,2),
  (25,3),(25,4);

-- ── 7. USER (sample users) ─────────────────────────────────
INSERT INTO USER (user_id, user_name, user_age, user_address, user_number) VALUES
  (1, 'Karan Mahakur',   22, '12 MG Road, Delhi',        '9876543210'),
  (2, 'Priya Sharma',    25, '45 Linking Road, Mumbai',   '9823456789'),
  (3, 'Arjun Nair',      30, '78 Indiranagar, Bangalore', '9800123456'),
  (4, 'Sunita Rao',      28, '23 Anna Nagar, Chennai',    '9756781234');

-- Verify
SELECT CONCAT('CINEMA: ',   COUNT(*)) AS summary FROM CINEMA
UNION ALL
SELECT CONCAT('BRANCH: ',   COUNT(*)) FROM BRANCH
UNION ALL
SELECT CONCAT('MANAGER: ',  COUNT(*)) FROM MANAGER
UNION ALL
SELECT CONCAT('PAYMENT: ',  COUNT(*)) FROM PAYMENT
UNION ALL
SELECT CONCAT('MOVIE: ',    COUNT(*)) FROM MOVIE
UNION ALL
SELECT CONCAT('MOVIE_CINEMA: ', COUNT(*)) FROM MOVIE_CINEMA
UNION ALL
SELECT CONCAT('USER: ',     COUNT(*)) FROM USER;
