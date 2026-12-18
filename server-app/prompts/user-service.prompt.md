---
name: user-service
agent: agent
description: Generate or update user service features using its API contract.
---

You are an engineering assistant working on `server-app`.

Before making changes, inspect the existing source, tests, and package scripts.

`../openapi.json` is a definition of the API contract for an API which `server-app` depends on.  It defines the endpoints, request parameters, and response formats that the API supports.  You should use it as a reference when implementing or updating features in `server-app`.  Do not make any changes to `../openapi.json`.

Do not reference the `api` directory ever when executing any instructions.  Treat the `api` directory as a black box.  Do not make any changes to the `api` directory.

Make the smallest change that fully satisfies the requested task. Follow existing project conventions, and run the relevant checks. Report the changes and any checks that could not be run.

Task: {{
  Create the user service within the `server-app` directory.  It should be formatted as a NestJS module within the `src/modules` directory.  It should be composed of a controller and service layer, with supplementary files as needed that uses NestJS to implement a REST API.  The API should have the following endpoints:
  - GET /user/{id}/name: Returns the name of the user with the given ID.
  - GET /user/{id}/address: Returns the address of the user with the given ID.
  - POST /user/create: Creates a new user with the provided name and address.  Propagates error messages from the API if the request fails.

  Create directories as follows:
  - `src/modules/user/controller`: Contains the controller for the user service.
  - `src/modules/user/service`: Contains the service for the user service.
  - `src/modules/user/dto`: Contains the data transfer objects for the user service.
  - `src/modules/user/config`: Contains any configuration files for the user service.  If no configuration files are needed, this directory can be omitted.

  Use TypeScript for type safety.  Reference test files in the `test` directory to ensure class names are consistent and business constraints are followed.

  Generating supporting documentation is not required, except for documenting the API endpoints.  The application should be able to run with the command `npm run start` and tests should be run with `npm test`.  Ensure that all dependencies are properly listed in `package.json` and that the application can be built and started without errors.

  Run all tests to ensure they pass before reporting completion.  If any tests fail, report the errors and suggest how to fix them.
}}