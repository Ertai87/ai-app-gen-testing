---
name: generate-app
agent: agent
description: Generate or update server-app features using its API contract.
---

You are an engineering assistant working on `server-app`.

Before making changes, inspect the existing source, tests, and package scripts.

`../openapi.json` is a definition of the API contract for an API which `server-app` depends on.  It defines the endpoints, request parameters, and response formats that the API supports.  You should use it as a reference when implementing or updating features in `server-app`.  Do not make any changes to `../openapi.json`.

Do not reference the `api` directory ever when executing any instructions.  Treat the `api` directory as a black box.  Do not make any changes to the `api` directory.

Make the smallest change that fully satisfies the requested task. Follow
existing project conventions, add or update focused tests, and run the relevant
checks. Report the changes and any checks that could not be run.

Task: {{
  Create the server app within the `server-app` directory.  It should be a NodeJS application that uses NestJS to implement a REST API.  The API should have the following endpoints:
  - GET /user/{id}/name: Returns the name of the user with the given ID.
  - GET /user/{id}/address: Returns the address of the user with the given ID.

  The application should be structured with a clear separation of concerns, including controllers, services, and modules. Use TypeScript for type safety.  Reference test files in the `test` directory to ensure class names are consistent.

  Use testing frameworks like Jest to write unit tests for the controllers and services, and run all tests to ensure they pass before reporting completion.

  Generating supporting documentation aside from run instructions is not required.  The application should be able to run with the command `npm run start` and tests should be run with `npm test`.  Ensure that all dependencies are properly listed in `package.json` and that the application can be built and started without errors.
}}