const db = require("../db");

const createBooking = async (booking) => {
  const {
    userId,
    busId,
    seats,
    from,
    to,
    date,
    totalPrice,
  } = booking;

  const result = await db.query(
    `INSERT INTO bookings (user_id, bus_id, seats, from_city, to_city, date, total_price)
     VALUES ($1, $2, $3, $4, $5, $6, $7)
     RETURNING *`,
    [userId, busId, seats, from, to, date, totalPrice]
  );

  return result.rows[0];
};

module.exports = {
  createBooking,
};
