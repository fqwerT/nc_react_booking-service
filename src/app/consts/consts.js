export const PATHS = {
  BOOKINGS: "/bookings",
  LOGIN: "/login",
  REGISTER: "/register",
};

export const UNSECURED_ROUTES = [PATHS.LOGIN, PATHS.REGISTER];
export const SECURED_ROUTES = [PATHS.BOOKINGS];
export const DATE_FORMAT = "DD/MM/YYYY";
export const TIME_FORMAT = "hh:mm"
export const BOOKING_TIME_PERIODS = [
  "8:00 - 10:00",
  "10:00 - 12:00",
  "12:00 - 14:00",
  "14:00 - 16:00",
  "16:00 - 18:00",
  "18:00 - 20:00",
];


export const BOOKINGS_ROOMS = [
 1,2,3,4,5
];
