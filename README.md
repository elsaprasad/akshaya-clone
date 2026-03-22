# Akshaya Web Portal Clone

A static frontend clone of the Kerala Akshaya portal. It demonstrates a responsive landing page with sections for mission, notifications, stats, and a functional feedback form with client-side validation.

## 📁 Project Structure

- `akshaya-clone.html`: Main HTML page with all portal sections.
- `style.css`: Styles for layout, typography, colors, responsive behavior.
- `script.js`: Client-side interactivity and form behavior (character counter, validation, submit handling, smooth scrolling).

## 🚀 Features

- Header navigation with anchor links
- Hero section with portal description
- Info cards for mission / vision / objectives
- Notifications list and stats section
- Feedback form:
  - Name, mobile, email, district, location
  - Subject and message (max 5000 chars)
  - Checkbox to identify Akshaya entrepreneurs + optional center code field
  - Client-side validation + mobile number formatting
  - Success message after submission (reset after 5 sec)
- Smooth scrolling via anchor links
- Desktop and mobile-ready adaptions

## 🛠️ Setup

1. Clone or download the repository.
2. Open `akshaya-clone.html` in your browser (double-click or via extension like Live Server).

No backend is required; the form submission is handled entirely in JavaScript and logged to the browser console.

## 🧪 Local Testing

- Fill out the feedback form and click **Submit Feedback**.
- Ensure required fields are completed.
- For mobile number, only digits are accepted and exactly 10 digits required.
- Try checking **Are you an Akshaya Entrepreneur?** to reveal the center code field.
- Observe the success panel and auto-reset behavior.

## 🛠️ Customization

- Change text content from `akshaya-clone.html`.
- Modify visual styles in `style.css`.
- Update form behavior in `script.js`.

## 📌 Notes

- This is a static clone intended for demonstration and prototyping.
- For production, add a backend API endpoint for saving feedback data.
- Consider accessibility improvements and mobile menu implementation.

## 📄 License

MIT License (or choose your own license).