# DevScope Architecture

## Overview

DevScope is a browser-based application built with vanilla JavaScript.

## Main files

- index.html: dashboard structure and interface elements
- style.css: visual design, responsive layout, and interactions
- app.js: API requests, profile rendering, analytics, and repository controls

## Data flow

1. A visitor enters a GitHub username.
2. The application requests the public profile.
3. The application retrieves public repositories.
4. Profile information and repository insights are rendered.
5. Repository search and sorting update the displayed collection.

## External dependency

The application communicates with the GitHub REST API.
No application backend or database is required.
