# GitHub API Reference

DevScope uses GitHub's public REST API.

## Profile endpoint

GET https://api.github.com/users/{username}

Used to retrieve public profile information and account statistics.

## Repository endpoint

GET https://api.github.com/users/{username}/repos?per_page=100&sort=updated

Used to retrieve public repositories, language information, stars, forks,
descriptions, and update timestamps.

## Error handling

- 404: username not found
- 403: API rate limit or access restriction
- Network errors: connection could not be completed
- Other unsuccessful responses: display an appropriate error

## Authentication

The application does not request GitHub credentials or access tokens.
Unauthenticated API requests are subject to GitHub rate limits.
