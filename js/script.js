/*
  Trinova – Online Learning Platform
  Shared JavaScript file for index.html, courses.html and register.html.

  The file has three separate features:
    A. Course search & category filter  (courses.html)
    B. Interactive registration form    (register.html)
    C. Course favorites, in memory only (courses.html)

  Every feature first checks that its elements exist on the current page,
  so the same file can be loaded on every page without console errors.
*/

/* ==========================================================
   CONSTANTS – values and messages that are easy to change
   ========================================================== */

// Search & filter (A)
const ALL_CATEGORIES_VALUE = "all";
const NO_RESULTS_MESSAGE = "No courses found. Try another title or category.";

// Registration form (B)
const MIN_NAME_LENGTH = 3;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;   // text@text.text, no spaces
const NAME_ERROR_MESSAGE = "Please enter your full name (at least " + MIN_NAME_LENGTH + " characters).";
const EMAIL_ERROR_MESSAGE = "Please enter a valid email address, for example name@example.com.";
const COURSE_ERROR_MESSAGE = "Please choose a course.";
const LEVEL_ERROR_MESSAGE = "Please choose your experience level.";
const DEMO_NOTICE_MESSAGE = "This is a frontend demonstration only. No email was sent and nothing was stored on a server.";

// Favorites (C)
const EMPTY_FAVORITES_MESSAGE = "You have no favorite courses yet.";
const ADD_FAVORITE_TEXT = "Add to Favorites";
const REMOVE_FAVORITE_TEXT = "Remove from Favorites";


/* ==========================================================
   A. COURSE SEARCH & CATEGORY FILTER (courses.html)
   ========================================================== */


/* ==========================================================
   B. INTERACTIVE REGISTRATION FORM (register.html)
   ========================================================== */


/* ==========================================================
   C. COURSE FAVORITES – IN MEMORY ONLY (courses.html)
   ========================================================== */
