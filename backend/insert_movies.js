// Run once: node insert_movies.js
require('dotenv').config();
const db = require('./config/db');

const movies = [
  ['Avengers: Endgame',                 'Indiranagar, Bangalore',   '14:00:00', '2026-04-28'],
  ['Avengers: Endgame',                 'Bandra West, Mumbai',      '18:30:00', '2026-04-29'],
  ['Interstellar',                      'Connaught Place, Delhi',   '10:00:00', '2026-04-27'],
  ['Interstellar',                      'Anna Nagar, Chennai',      '13:30:00', '2026-04-30'],
  ['Inception',                         'Banjara Hills, Hyderabad', '11:00:00', '2026-04-27'],
  ['Inception',                         'Salt Lake, Kolkata',       '19:00:00', '2026-05-01'],
  ['The Dark Knight',                   'Connaught Place, Delhi',   '15:30:00', '2026-04-28'],
  ['The Dark Knight',                   'Indiranagar, Bangalore',   '20:00:00', '2026-05-02'],
  ['Oppenheimer',                       'Bandra West, Mumbai',      '09:00:00', '2026-04-28'],
  ['Oppenheimer',                       'Anna Nagar, Chennai',      '12:30:00', '2026-04-29'],
  ['Barbie',                            'Salt Lake, Kolkata',       '10:30:00', '2026-05-01'],
  ['Barbie',                            'Banjara Hills, Hyderabad', '16:00:00', '2026-05-03'],
  ['Spider-Man: No Way Home',           'Connaught Place, Delhi',   '11:30:00', '2026-04-29'],
  ['Spider-Man: No Way Home',           'Indiranagar, Bangalore',   '17:30:00', '2026-05-01'],
  ['Dune: Part Two',                    'Bandra West, Mumbai',      '13:00:00', '2026-05-02'],
  ['Dune: Part Two',                    'Anna Nagar, Chennai',      '20:30:00', '2026-05-04'],
  ['The Godfather',                     'Banjara Hills, Hyderabad', '14:30:00', '2026-04-30'],
  ['Parasite',                          'Salt Lake, Kolkata',       '18:00:00', '2026-05-02'],
  ['Everything Everywhere All at Once', 'Connaught Place, Delhi',   '21:00:00', '2026-05-03'],
  ['Pushpa 2: The Rule',               'Banjara Hills, Hyderabad', '09:00:00', '2026-04-27'],
  ['RRR',                               'Anna Nagar, Chennai',      '11:30:00', '2026-04-28'],
  ['KGF Chapter 2',                     'Salt Lake, Kolkata',       '15:00:00', '2026-04-29'],
  ['Pathaan',                           'Bandra West, Mumbai',      '17:00:00', '2026-04-30'],
  ['The Lion King',                     'Indiranagar, Bangalore',   '10:00:00', '2026-05-05'],
];

const cinemas = [
  [1, 'PVR IMAX',         'Connaught Place, Delhi',   8],
  [2, 'INOX Multiplex',   'Indiranagar, Bangalore',   6],
  [3, 'Cinepolis',        'Bandra West, Mumbai',      10],
  [4, 'SPI Cinemas',      'Anna Nagar, Chennai',      5],
  [5, 'Prasads IMAX',     'Banjara Hills, Hyderabad', 7],
  [6, 'Carnival Cinemas', 'Salt Lake, Kolkata',       4],
];

const payments = [
  [1,'UPI'], [2,'Credit Card'], [3,'Debit Card'], [4,'Net Banking'], [5,'Cash']
];

(async () => {
  try {
    // Insert movies
    console.log('Inserting movies...');
    for (const [desc, loc, time, date] of movies) {
      await db.query(
        'INSERT INTO MOVIE (description, location, showtime, date) VALUES (?,?,?,?)',
        [desc, loc, time, date]
      );
    }

    // Insert cinemas (ignore duplicates)
    console.log('Inserting cinemas...');
    for (const [id, name, loc, screens] of cinemas) {
      await db.query(
        'INSERT IGNORE INTO CINEMA (cinema_id, cinema_name, cinema_location, total_screens) VALUES (?,?,?,?)',
        [id, name, loc, screens]
      );
    }

    // Insert payment types (ignore duplicates)
    console.log('Inserting payment types...');
    for (const [id, type] of payments) {
      await db.query('INSERT IGNORE INTO PAYMENT (payment_id, payment_type) VALUES (?,?)', [id, type]);
    }

    // Verify
    const [[{ mc }]] = await db.query('SELECT COUNT(*) as mc FROM MOVIE');
    const [[{ cc }]] = await db.query('SELECT COUNT(*) as cc FROM CINEMA');
    const [[{ pc }]] = await db.query('SELECT COUNT(*) as pc FROM PAYMENT');

    console.log(`\n✅ Done!`);
    console.log(`   Movies:        ${mc}`);
    console.log(`   Cinemas:       ${cc}`);
    console.log(`   Payment types: ${pc}`);
    process.exit(0);
  } catch (err) {
    console.error('❌ Error:', err.message);
    process.exit(1);
  }
})();
