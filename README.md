# ai-app-gen-testing
App to test whether AI prompts can generate an app reliably.

This app was generated entirely using AI.

## App structure

- `api/` contains the TypeScript NestJS backend API source and tests. Its AWS
  SDK dependencies include the DynamoDB client and document client.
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

Open [server-app/prompts/generate-app.prompt.md](./server-app/prompts/generate-app.prompt.md)
in Copilot Chat and run it to generate the NestJS server app. The
prompt defines the TypeScript REST endpoints and asks for controller and
service tests.

Run `npm install` from `api/` to install dependencies. Then run `npm start`
from `api/` to initialize Terraform, interactively apply the infrastructure,
compile TypeScript, insert 50 randomly generated users, and start the NestJS
API on port 3000 (or `PORT`). `GET /user/get` returns all users from the
`User` table, and `GET /user/get/:accountId` returns a user by account ID. The
seeder writes at a rate suited to the table's 1 WCU and
refuses to overwrite an existing `account_id`. It uses the standard AWS
credential chain and defaults to `us-east-2`. Run `npm test` to compile and run
the Jest unit tests, or `npm run seed` to compile and seed after the table is
provisioned.

With the API server running, start the server app using `npm run start` to make requests through the server app and validate that it works.

Run `npm run takedown` from `api/` to interactively destroy the Terraform
resources; this deletes the DynamoDB table and its data.

API TypeScript files use Prettier with MDN's published formatting configuration.
Run `npm run format` from `api/` to format them, or `npm run format:check` to
check formatting. The controller's inputs and outputs are documented in
[server-app/openapi.json](./server-app/openapi.json).
