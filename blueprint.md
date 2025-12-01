# Nanny App Blueprint

## Overview

This application is a simple platform for finding and favoriting nannies. It includes user authentication, a page to browse available nannies, and a page to view a list of favorite nannies.

## Features

*   **User Authentication:** Users can sign up and log in to their accounts.
*   **Browse Nannies:** A dedicated page displays a list of available nannies with their details, including name, location, rating, and price.
*   **Favorites:** Logged-in users can add and remove nannies from their favorites list.
*   **Protected Routes:** The "Favorites" page is a protected route, accessible only to logged-in users.

## Styling and Design

*   **Global Styles:** A `GlobalStyles.tsx` file provides consistent styling across the application.
*   **Styled-Components:** The application uses styled-components for component-level styling.
*   **Component Library:** Material-UI is used for some UI elements.
*   **Layout:** A consistent layout is maintained with a `Layout` component that includes a navigation bar.

## Project Structure

*   **`src/components`:** Contains reusable components like `Layout`, `NannyCard`, and `ProtectedRoute`.
*   **`src/context`:** Holds the `AuthContext` and `FavoritesContext` for state management.
*   **`src/pages`:** Includes the main pages of the application: `Home`, `Nannies`, `Favorites`, `Signup`, and `Login`.
*   **`src/firebase`:** The `firebase.ts` file initializes and configures the Firebase SDK.
*   **`public`:** Contains static assets, including `nannies.json` for dummy data and nanny images.

## Current Plan

This is the initial version of the application. The current plan was to implement the core features described above.
