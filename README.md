# Practicas-testing

this proyect has a objetive is practice the correct way to tester.

##### Code tools

- TypeScript
- Node.js
- npm
- Git
- Vitets
- ESLint y Prettier

---

##### Installation and Execution

###### 1. Prerequisites

Before you begin, ensure that you have the following tools installed:

- Node.js
- npm
- Git

To verify that they are installed correctly, run:

```bash
node -v
npm -v
git --version
```

###### 2. Clone the repository

Clone the repository using the following command:

```bash
git clone REPOSITORY_URL
```

Navigate to the project folder:

```bash
cd project-name
```

###### 3. Install dependencies

Install the dependencies defined in the `package.json` file:

```bash
npm install
```

###### 4. Compile TypeScript

To compile the TypeScript files into JavaScript, run:

```bash
npx tsc
```

To enable automatic compilation when saving changes:

```bash
npx tsc --watch
```

## Week 4 - Insurance System

During this week, the insurance system was improved by implementing:

- Insurance models and business rules.
- Insurance price and date validation.
- SQLite tariff queries.
- Unit tests with Vitest.
- Simulated API integration.
- API error handling.
- Validation of external API responses.
- Diagnostic documentation.
- Known risks documentation.

### Run tests

###### 5. Run the project

Once the project has been compiled, run the generated JavaScript file:

```bash
node dist/index.js
```

**Note:** The path may vary depending on the configuration 
in the `tsconfig.json` file.

###### 6. Run unit tests

To run all unit tests using Vitest:

```bash
npx vitest run
```

To run the tests in

---

##### 6. Exercises Completed

During the first week of training, practical activities were carried out, focusing on the fundamentals of TypeScript, Git usage, unit testing, and programming best practices.

###### Day 1: Development Environment Setup
- Installation and configuration of Node.js and npm.
- Setting up the TypeScript project.
- Creating the `tsconfig.json` file.
- Initializing and configuring the Git repository.
- Creating branches and making commits.

###### Day 2: TypeScript Fundamentals
- Declaring variables using `let` and `const`.
- Implementing primitive data types.
- Applying type inference.
- Creating functions with typed parameters and return values.
- Working on practical exercises involving functions.

###### Day 3: Data Modeling
- Creating and using interfaces.
- Defining custom types using `type`.
- Implementing union types.
- Using optional and read-only properties.
- Modeling objects using interfaces and types.

###### Day 4: Unit Testing
- Introduction to unit testing.
- Running tests using Vitest.
- Identifying successful and failed test cases.
- Interpreting test errors.
- Verifying the behavior of implemented functions.

###### Day 5: Code Quality
- Applying programming best practices.
- Reviewing naming conventions.
- Analyzing code using ESLint.
- Verifying formatting using Prettier.
- Organizing and improving the project structure.

---

##### 7. Unit Testing

During the first week, Vitest was used to execute unit tests and verify the behavior of the functions developed. ### Running Tests

To run the unit tests, use the following command:

```bash
npx vitest run
```

To run the tests in watch mode:

```bash
npx vitest
```

###### Test Results

The results obtained during execution were:

- **Total tests run:** [Quantity]
- **Passed tests:** [Quantity]
- **Failed tests:** [Quantity]

###### Verification

Tests make it possible to verify that functions produce the expected results and to identify potential errors in their implementation.

---

##### 8. Key Takeaways

During the first week of training, foundational knowledge of TypeScript and the tools used in software development was strengthened.

Key takeaways included:

- Understanding how TypeScript works and how it compiles into JavaScript.
- Using variables, data types, and type inference.
- Implementing functions with typed parameters and return values.
- Creating interfaces and custom types to represent data structures.
- Understanding the importance of static typing for error prevention.
- Basic use of Git for version control.
- Understanding the purpose and function of unit tests.
- Running and interpreting tests using Vitest.
- Applying best practices to improve code readability and organization.
- Recognizing the importance of ESLint and Prettier for maintaining consistent code.

###### Conclusion

The first week established the necessary foundation for developing applications with TypeScript, provided an understanding of the importance of typing, and introduced unit testing and code quality tools.