
# Cypress Automation Project

## Overview
This repository contains automated UI test scripts developed using Cypress with JavaScript.

The project focuses on practicing web application testing and automating UI interactions, including dynamic dropdown functionality.

## Technologies Used
- Cypress
- JavaScript
- Node.js
- npm

## Project Structure

```text
cypressautomation/
│
├── cypress/
│   ├── e2e/
│   │   └── dropdown.cy.js
│   │
│   ├── fixtures/
│   │   └── example.json
│   │
│   └── support/
│       ├── commands.js
│       └── e2e.js
│
├── cypress.config.js
├── package.json
├── package-lock.json
├── .gitignore
└── README.md
```

## Prerequisites

Make sure you have the following installed:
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

Install project dependencies:

```bash
npm install
```

## Running Tests

### Open Cypress Test Runner

```bash
npx cypress open
```

### Run Dynamic Dropdown Test in Headless Mode

```bash
npx cypress run --spec "cypress/e2e/dropdown.cy.js"
```

## Test Coverage

Currently implemented:
- Dynamic dropdown automation.

More test scenarios will be added as the project develops.

## Author

SQA Analyst | Learning and practicing Cypress automation.
