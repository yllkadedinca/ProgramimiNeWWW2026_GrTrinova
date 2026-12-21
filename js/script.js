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

const searchInput = document.getElementById("search-input");
const categorySelect = document.getElementById("category-select");
const resetButton = document.getElementById("reset-button");
const noResultsMessage = document.getElementById("no-results");
const courseCards = document.querySelectorAll(".course-card");

// Shows only the cards whose title contains the search text AND whose category is selected.
function filterCourses() {
  const searchText = searchInput.value.trim().toLowerCase();   // ignore spaces and upper/lower case
  const selectedCategory = categorySelect.value;
  let visibleCount = 0;

  courseCards.forEach(function (card) {
    const title = card.querySelector(".course-title").textContent.toLowerCase();
    const category = card.dataset.category;                    // value of data-category

    const matchesTitle = title.includes(searchText);
    const matchesCategory = selectedCategory === ALL_CATEGORIES_VALUE || category === selectedCategory;

    if (matchesTitle && matchesCategory) {
      card.classList.remove("hidden");
      visibleCount = visibleCount + 1;
    } else {
      card.classList.add("hidden");
    }
  });

  showNoResultsMessage(visibleCount === 0);
}

// Shows the "No courses found" message when show is true, hides it otherwise.
function showNoResultsMessage(show) {
  if (show) {
    noResultsMessage.classList.remove("hidden");
    noResultsMessage.textContent = NO_RESULTS_MESSAGE;
  } else {
    noResultsMessage.classList.add("hidden");
    noResultsMessage.textContent = "";
  }
}

// Clears the search box, selects "All categories" and shows all cards again.
function resetFilters() {
  searchInput.value = "";
  categorySelect.value = ALL_CATEGORIES_VALUE;
  filterCourses();
}

// Connect feature A only if its elements exist on this page.
if (searchInput && categorySelect && resetButton && noResultsMessage) {
  searchInput.addEventListener("input", filterCourses);      // runs on every typed letter
  categorySelect.addEventListener("change", filterCourses);  // runs when a category is chosen
  resetButton.addEventListener("click", resetFilters);
}


/* ==========================================================
   B. INTERACTIVE REGISTRATION FORM (register.html)
   ========================================================== */

const registerForm = document.getElementById("register-form");
const nameInput = document.getElementById("full-name");
const emailInput = document.getElementById("email");
const courseSelect = document.getElementById("course");
const levelSelect = document.getElementById("level");
const messageInput = document.getElementById("message");
const confirmationBox = document.getElementById("confirmation");

// Shows an error message under a field and marks the field as invalid.
function showError(field, message) {
  const errorElement = document.getElementById(field.id + "-error");   // e.g. "email-error"
  errorElement.textContent = message;
  field.classList.add("invalid");
  field.setAttribute("aria-invalid", "true");
}

// Removes all old error messages and invalid marks from the form.
function clearErrors() {
  const fields = [nameInput, emailInput, courseSelect, levelSelect];

  fields.forEach(function (field) {
    document.getElementById(field.id + "-error").textContent = "";
    field.classList.remove("invalid");
    field.removeAttribute("aria-invalid");
  });
}

// Checks every field and returns true only if all of them are valid.
function validateForm() {
  let isValid = true;

  // Extra check beyond HTML: the name must have at least MIN_NAME_LENGTH characters after trim()
  if (nameInput.value.trim().length < MIN_NAME_LENGTH) {
    showError(nameInput, NAME_ERROR_MESSAGE);
    isValid = false;
  }

  // Extra check beyond HTML: the email must match EMAIL_PATTERN (HTML alone accepts "a@b")
  if (!EMAIL_PATTERN.test(emailInput.value.trim())) {
    showError(emailInput, EMAIL_ERROR_MESSAGE);
    isValid = false;
  }

  // A course must be selected (the placeholder option has value "")
  if (courseSelect.value === "") {
    showError(courseSelect, COURSE_ERROR_MESSAGE);
    isValid = false;
  }

  if (levelSelect.value === "") {
    showError(levelSelect, LEVEL_ERROR_MESSAGE);
    isValid = false;
  }

  return isValid;
}

// Adds one "Label: value" line to the summary list.
function addSummaryItem(list, label, value) {
  const item = document.createElement("li");
  const labelElement = document.createElement("strong");
  labelElement.textContent = label + ": ";

  item.appendChild(labelElement);
  item.appendChild(document.createTextNode(value));   // user text is added as plain text, never as HTML
  list.appendChild(item);
}

// Builds and shows the summary of the entered data, with the demo notice.
function showConfirmation() {
  confirmationBox.textContent = "";   // remove the previous summary

  const title = document.createElement("h3");
  title.textContent = "Registration Summary (Demo)";

  const list = document.createElement("ul");
  list.className = "summary-list";
  addSummaryItem(list, "Name", nameInput.value.trim());
  addSummaryItem(list, "Email", emailInput.value.trim());
  addSummaryItem(list, "Course", courseSelect.value);
  addSummaryItem(list, "Experience level", levelSelect.value);

  // The message is optional: show it only if the user wrote something
  const message = messageInput.value.trim();
  if (message !== "") {
    addSummaryItem(list, "Message", message);
  }

  const notice = document.createElement("p");
  notice.className = "demo-notice";
  notice.textContent = DEMO_NOTICE_MESSAGE;

  confirmationBox.appendChild(title);
  confirmationBox.appendChild(list);
  confirmationBox.appendChild(notice);
  confirmationBox.classList.remove("hidden");
  confirmationBox.focus();   // move focus (and the screen) to the summary
}

// Runs when the form is submitted: stops the real sending, validates and shows the summary.
function handleRegisterSubmit(event) {
  event.preventDefault();   // the page does not reload and nothing is sent

  clearErrors();
  confirmationBox.classList.add("hidden");

  if (validateForm()) {
    showConfirmation();     // read the values first...
    registerForm.reset();   // ...then empty the form
  }
}

// Connect feature B only if the form exists on this page.
if (registerForm && nameInput && emailInput && courseSelect && levelSelect && messageInput && confirmationBox) {
  registerForm.addEventListener("submit", handleRegisterSubmit);
}


/* ==========================================================
   C. COURSE FAVORITES – IN MEMORY ONLY (courses.html)
   ========================================================== */

const favoritesList = document.getElementById("favorites-list");
const favoritesCount = document.getElementById("favorites-count");
const favoritesEmpty = document.getElementById("favorites-empty");
const favoriteButtons = document.querySelectorAll(".favorite-button");

// The favorite course titles. Kept only in memory: the list is empty again after a page reload.
const favorites = [];

// Returns the title of the course card that contains the given button.
function getCourseTitle(button) {
  const card = button.closest(".course-card");
  return card.querySelector(".course-title").textContent;
}

// Adds the clicked course to favorites, or removes it if it is already there.
function toggleFavorite(event) {
  const title = getCourseTitle(event.currentTarget);

  if (favorites.includes(title)) {
    removeFavorite(title);
  } else {
    favorites.push(title);
    renderFavorites();
  }
}

// Removes one course title from the favorites array and updates the page.
function removeFavorite(title) {
  const index = favorites.indexOf(title);
  if (index !== -1) {
    favorites.splice(index, 1);   // remove 1 item at this position
  }
  renderFavorites();
}

// Creates one <li> for the favorites list: the course title and a "Remove" button.
function createFavoriteItem(title) {
  const item = document.createElement("li");
  item.className = "favorite-item";

  const name = document.createElement("span");
  name.className = "favorite-title";
  name.textContent = title;

  const removeButton = document.createElement("button");
  removeButton.type = "button";
  removeButton.className = "btn btn-secondary btn-small";
  removeButton.textContent = "Remove";
  removeButton.setAttribute("aria-label", "Remove " + title + " from favorites");
  removeButton.addEventListener("click", function () {
    removeFavorite(title);
  });

  item.appendChild(name);
  item.appendChild(removeButton);
  return item;
}

// Updates the text and aria-pressed of every "Add to Favorites" button.
function updateFavoriteButtons() {
  favoriteButtons.forEach(function (button) {
    const title = getCourseTitle(button);

    if (favorites.includes(title)) {
      button.textContent = REMOVE_FAVORITE_TEXT;
      button.setAttribute("aria-pressed", "true");
    } else {
      button.textContent = ADD_FAVORITE_TEXT;
      button.setAttribute("aria-pressed", "false");
    }
  });
}

// Rebuilds the favorites list, the counter badge, the empty message and the buttons.
function renderFavorites() {
  favoritesList.textContent = "";   // remove all old list items

  favorites.forEach(function (title) {
    favoritesList.appendChild(createFavoriteItem(title));
  });

  favoritesCount.textContent = favorites.length;

  if (favorites.length === 0) {
    favoritesEmpty.classList.remove("hidden");
  } else {
    favoritesEmpty.classList.add("hidden");
  }

  updateFavoriteButtons();
}

// Connect feature C only if its elements exist on this page.
if (favoritesList && favoritesCount && favoritesEmpty) {
  favoritesEmpty.textContent = EMPTY_FAVORITES_MESSAGE;

  favoriteButtons.forEach(function (button) {
    button.addEventListener("click", toggleFavorite);
  });

  renderFavorites();   // show the starting state: counter 0 and the empty message
}
