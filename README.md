# ai-app-gen-testing
App to test whether AI prompts can generate an app reliably.

This app was generated entirely using AI.

## App structure

- `api/` contains the TypeScript NestJS backend API source and tests. Its AWS
  SDK dependencies include the DynamoDB client and document client.
  The user feature is organized under `api/src/modules/user/`, with separate
  controller, service, and DTO layers. Seed-data generation and database
  writes also live in that module and run automatically at API startup.
- `api/terraform/` provisions the DynamoDB table named `User` in `us-east-2`.
  The table uses provisioned capacity of 1 read capacity unit and 1 write
  capacity unit, and `account_id` as its string partition key; applications
  should store it as a UUID. `name` and `address` are regular DynamoDB item
  attributes and do not need table schema declarations.
- `server-app/` contains the server app source and tests, its API contract at
  `openapi.json`, and reusable AI prompts under `prompts/`.

The table's Standard class and low provisioned capacity are within DynamoDB's
published free-tier limits (25 read capacity units, 25 write capacity units,
and 25 GB of storage per Region and payer account). Free-tier coverage depends
on the AWS account's eligibility and combined usage; exceeding those limits
may incur charges. Terraform uses the standard AWS provider credential chain;
no credentials are stored in this repository.

## Generating the server app

Run [server-app/prompts/app-setup.prompt.md](./server-app/prompts/app-setup.prompt.md)
in Copilot Chat first to set up the server-app working directory and install
its dependencies. Then run
[server-app/prompts/user-service.prompt.md](./server-app/prompts/user-service.prompt.md)
to generate the NestJS user module, including its REST endpoints and tests.
The generated server app exposes `GET /user/{id}/name`,
`GET /user/{id}/address`, and `POST /user/create`.

Run `npm install` from `api/` to install dependencies. Then run `npm start`
from `api/` to initialize Terraform, interactively apply the infrastructure,
compile TypeScript, and start the NestJS API on port 3000 (or `PORT`). During
Nest startup, the API seeds 50 users before it begins listening.
`GET /user/get` returns all users from the
`User` table, and `GET /user/get/:accountId` returns a user by account ID.
`POST /user/create` accepts a JSON body with nonblank `name` and `address`
fields. The API generates the user's UUID `account_id` and returns the created
user with status `201`; missing or blank fields produce status `400`. The
seeder writes at a rate suited to the table's 1 WCU and
refuses to overwrite an existing `account_id`. It uses the standard AWS
credential chain and defaults to `us-east-2`. Run `npm test` to compile and run
the Jest unit tests.

With the API server running, start the server app using `npm run start` to make requests through the server app and validate that it works.

Run `npm run takedown` from `api/` to interactively destroy the Terraform
resources; this deletes the DynamoDB table and its data.

API TypeScript files use Prettier with MDN's published formatting configuration.
Run `npm run format` from `api/` to format them, or `npm run format:check` to
check formatting. The controller's inputs and outputs are documented in
[server-app/openapi.json](./server-app/openapi.json).
