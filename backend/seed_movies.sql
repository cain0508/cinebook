-- Sample movies for movie_ticket_booking database
-- Run this file: mysql -u root movie_ticket_booking < seed_movies.sql

INSERT INTO MOVIE (description, location, showtime, date) VALUES
  ('Avengers: Endgame',                 'Connaught Place, Delhi',   '09:30:00', '2026-04-28'),
  ('Avengers: Endgame',                 'Indiranagar, Bangalore',   '14:00:00', '2026-04-28'),
  ('Avengers: Endgame',                 'Bandra West, Mumbai',      '18:30:00', '2026-04-29'),
  ('Interstellar',                      'Connaught Place, Delhi',   '10:00:00', '2026-04-27'),
  ('Interstellar',                      'Anna Nagar, Chennai',      '13:30:00', '2026-04-30'),
  ('Inception',                         'Banjara Hills, Hyderabad', '11:00:00', '2026-04-27'),
  ('Inception',                         'Salt Lake, Kolkata',       '19:00:00', '2026-05-01'),
  ('The Dark Knight',                   'Connaught Place, Delhi',   '15:30:00', '2026-04-28'),
  ('The Dark Knight',                   'Indiranagar, Bangalore',   '20:00:00', '2026-05-02'),
  ('Oppenheimer',                       'Bandra West, Mumbai',      '09:00:00', '2026-04-28'),
  ('Oppenheimer',                       'Anna Nagar, Chennai',      '12:30:00', '2026-04-29'),
  ('Barbie',                            'Salt Lake, Kolkata',       '10:30:00', '2026-05-01'),
  ('Barbie',                            'Banjara Hills, Hyderabad', '16:00:00', '2026-05-03'),
  ('Spider-Man: No Way Home',           'Connaught Place, Delhi',   '11:30:00', '2026-04-29'),
  ('Spider-Man: No Way Home',           'Indiranagar, Bangalore',   '17:30:00', '2026-05-01'),
  ('Dune: Part Two',                    'Bandra West, Mumbai',      '13:00:00', '2026-05-02'),
  ('Dune: Part Two',                    'Anna Nagar, Chennai',      '20:30:00', '2026-05-04'),
  ('The Godfather',                     'Banjara Hills, Hyderabad', '14:30:00', '2026-04-30'),
  ('Parasite',                          'Salt Lake, Kolkata',       '18:00:00', '2026-05-02'),
  ('Everything Everywhere All at Once', 'Connaught Place, Delhi',   '21:00:00', '2026-05-03');
