
# Cypress Automation Project

## Overview

This repository contains UI automation test scripts developed using Cypress and JavaScript.

The project demonstrates automation of common web application interactions, including dynamic dropdowns, JavaScript alerts, confirmation dialogs, prompts, and basic authentication.

## Technologies Used

- Cypress
- JavaScript
- Node.js
- npm

## Project Structure

```text
cypressautomation/
├── cypress/
│   ├── e2e/
│   │   ├── dropdown.cy.js
│   │   └── alerts.cy.js
│   ├── fixtures/
│   └── support/
├── cypress.config.js
├── package.json
├── package-lock.json
├── .gitignore
└── README.md
```

## Test Scenarios

### 1. Dynamic Dropdown Testing

- Automates interaction with a dynamic dropdown.
- Validates dropdown behavior.

### 2. JavaScript Alerts and Authentication

Automates the following scenarios on [The Internet](https://the-internet.herokuapp.com/):

- JavaScript alert: verifies alert text and result message.
- JavaScript confirmation: accepts the confirmation dialog.
- JavaScript confirmation: cancels the confirmation dialog.
- JavaScript prompt: enters text and verifies the result.
- Basic authentication: verifies access using valid credentials.

## Prerequisites

- Node.js
- npm

## Installation

Clone the repository:

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

Navigate to the project directory:

```bash
cd cypressautomation
```

Install dependencies:

```bash
npm install
```

## Running Tests

### Open Cypress Test Runner

```bash
npx cypress open
```

### Run the Alerts Test

```bash
npx cypress run --spec "cypress/e2e/alerts.cy.js"
```

### Run the Dropdown Test

```bash
npx cypress run --spec "cypress/e2e/dropdown.cy.js"
```

### Run the iFrame Test

```bash
npx cypress run --spec "cypress/e2e/frames.cy.js"
```

### Run the Tabs Test

```bash
npx cypress run --spec "cypress/e2e/tabs.cy.js"

### Run All Cypress Tests

```bash
npx cypress run
```

## Author

SQA Analyst | Cypress Automation Practice