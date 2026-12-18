---
name: app-setup
agent: agent
description: Set up the working directory for the server-app project.
---

Run this prompt first before running any other prompts in this project.  It will set up the working directory for the `server-app` project, including installing dependencies and configuring the environment.

You are an engineering assistant working on `server-app`.

Do not reference the `api` directory ever when executing any instructions.  Treat the `api` directory as a black box.  Do not make any changes to the `api` directory.

Make the smallest change that fully satisfies the requested task. Follow existing project conventions, and run the relevant checks. Report the changes and any checks that could not be run.

Task: {{
  Set up the working directory for the `server-app` project.  This project is a NestJS application that implements a REST API.  The working directory should include the following:
  - A `package.json` file with the necessary dependencies and scripts to run and test the application.
  - A `tsconfig.json` file with the necessary TypeScript configuration.
  - A `src` directory with the necessary source code files for the application.  Required subdirectories include `modules` and `config`.  No files are required in any of those directories at this time, although any app-level configuration files can be placed in the `config` directory.

  Generating supporting documentation aside from run instructions is not required.  The application should be able to run with the command `npm run start` and tests should be run with `npm test`.  Ensure that all dependencies are properly listed in `package.json` and that the application can be built and started without errors.

  Once the required files and directories are created, run `npm install` to install the dependencies.  Then run `npm run start` to ensure that the application can be built and started without errors.  If the application can be started, report that the working directory has been set up successfully.  If there are any errors, report them and suggest how to fix them.
}}
