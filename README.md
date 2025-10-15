# House Listing Application

This is a Vue.js web application for a house listing platform, built as part of a front-end assessment. The application allows users to view, create, edit, and delete house listings.

## Table of Contents
- [Project Overview](#project-overview)
- [Features](#features)
- [Technology Stack](#technology-stack)
- [API Interaction](#api-interaction)
- [Installation](#installation)
- [Development](#development)
- [Building for Production](#building-for-production)
- [Linting and Formatting](#linting-and-formatting)
- [Commit Conventions](#commit-conventions)
- [Design Guidelines](#design-guidelines)
- [User Stories Implemented](#user-stories-implemented)

## Project Overview
This project is a web application for a house listing platform, developed as a front-end assessment. It focuses on creating a clean, simple, and minimal implementation while adhering to specific project constraints and directives. The codebase is designed with a focus on readability, maintainability, and adherence to best practices, leveraging Vue 3 and Pinia effectively. The application provides a comprehensive solution for managing house listings, from viewing available properties to creating, editing, and deleting user-owned listings.

## Features
- **View House Listings:** See an overview of all available houses.
- **Search Listings:** Filter houses by various properties (e.g., city, street).
- **Sort Listings:** Sort houses by price or size.
- **View House Details:** Access in-depth information about a selected house.
- **Create Listings:** Add new house listings through a form with validation.
- **Edit Listings:** Modify existing house listings.
- **Delete Listings:** Remove user-owned listings with a confirmation step.
- **Responsive Design:** Adapts to different screen sizes (desktop and mobile).

## Technology Stack
- **Framework:** Vue.js 3
- **Build Tool:** Vite
- **Language:** JavaScript
- **State Management:** Pinia
- **Routing:** Vue Router
- **Styling:** Plain CSS (no UI libraries used)

## API Interaction
The application interacts with a remote API to fetch, create, update, and delete house listings. An API key is required for all interactions and is stored in a `.env` file as `VITE_API_KEY`. The API is accessible via `https://api.intern.d-tt.nl/api/houses`.

## Installation
To set up the project locally, ensure you have Node.js (version ^20.19.0 or >=22.12.0) and npm installed. Then, run the following commands:

```sh
npm install
```

## Development
To run the development server:

```sh
npm run dev
```
The application will be available at `http://localhost:5173` (or another port if 5173 is in use).

## Building for Production
To build the application for production:

```sh
npm run build
```
The production-ready files will be located in the `dist` directory.

## Linting and Formatting
To lint the project files:

```sh
npm run lint
```
To format the project files:

```sh
npm run format
```

## Commit Conventions
This project adheres to a commit message convention using a type prefix followed by a concise description (e.g., `feat: Add new feature`, `docs: Update documentation`).

## Code Quality & Design Guidelines

This project prioritizes clean, maintainable, and extensible code. Key aspects include:

*   **Consistency:** Achieved through standardized function declarations (arrow functions), consistent commenting, clear naming conventions (e.g., PascalCase for components, kebab-case for utilities), and a structured CSS architecture. Vue components maintain `<template>`, `<script setup>`, `<style scoped>` order, with logical script block organization.
*   **Reusability:** Demonstrated by modular components (e.g., `HouseForm`, `ConfirmationModal`), custom composables (`useDeleteHouse`, `useNavigation`), a centralized Pinia store with reusable actions (e.g., `withLoadingAndError`), and utility functions (`createHouseFormData`).
*   **Extensibility:** Supported by a modular architecture with clear separation of concerns, an easily expandable Vue Router setup, a flexible Pinia store for new state/actions, component-based UI development, and a well-defined API layer.

All styling is done with plain CSS, adhering to a defined style guide for element colors, text colors, font families, and font sizes. No UI libraries are used. For detailed design specifications, refer to the design overflow links:
*   [Desktop workflow](https://www.figma.com/file/L462PS44r2T4d5f222bRPB/DTT-Front-end-Home-Assignment-Case?node-id=0%3A1)
*   [Mobile workflow](https://www.figma.com/file/L462PS44r2T4d5f222bRPB/DTT-Front-end-Home-Assignment-Case?node-id=33%3A33)

## User Stories Implemented
All user stories (1-9) as defined in the `assessment.md` have been implemented:
- **User Story 1:** Fixed navigation header with active page indication.
- **User Story 2:** Overview of all available houses with essential details.
- **User Story 3:** Search functionality with clear input and result indication.
- **User Story 4:** Sorting options by price or size.
- **User Story 5:** Detailed house page with in-depth information.
- **User Story 6:** Form for creating new house listings with validation and redirection.
- **User Story 7:** Conditional edit and delete actions on house cards and detail pages.
- **User Story 8:** Form for editing existing house listings with pre-filled data and validation.
- **User Story 9:** Delete listing functionality with confirmation.

The implementation of these user stories showcases the project's commitment to reusable components, modular architecture, and extensible design patterns.