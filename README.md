# CS465
Travlr Getaways — Full-Stack Web Application

Travlr Getaways is a full-stack web application developed using the MEAN stack (MongoDB, Express.js, Angular, and Node.js). It serves both a customer-facing portal for browsing travel packages and a secured administrative Single-Page Application (SPA) for managing trip inventory via CRUD operations.

Architecture

Frontend Development Comparison: Express HTML, JavaScript, and SPA

Throughout this project, three distinct frontend paradigms were utilized to meet different user needs:

Express HTML (Server-Side Rendering with Handlebars/HBS):

Used for the customer-facing side of the application. The Express server renders HTML templates (hbs) on the backend using partials before sending the complete page to the browser. This approach provides fast initial page loads and strong SEO, though navigating between pages triggers full page reloads.

Vanilla JavaScript:

Used primarily to support lightweight interactivity, manage Express routing/controller logic, and handle data parsing on both the server and client sides. While flexible, building a complex, stateful UI with vanilla JavaScript alone requires significant manual DOM manipulation.

Single-Page Application (Angular SPA):

Used for the administrative dashboard (served from http://localhost:4200). Unlike traditional multi-page Express views, the Angular SPA loads a single HTML shell and dynamically updates the view in the browser by fetching JSON data from the REST API. This creates a seamless, app-like experience for administrators performing frequent create, read, update, and delete (CRUD) operations.

Why MongoDB (NoSQL)?

The backend uses MongoDB because it stores data as flexible, JSON-like documents (BSON). This aligns naturally with the JavaScript/Node.js ecosystem, eliminating the need for complex object-relational mapping (ORM). Additionally, MongoDB’s schema flexibility allows travel trip records and user credentials to evolve easily over time, while Mongoose provides schema validation and structured models where needed.

Functionality

JSON vs. JavaScript & Full-Stack Integration

How they differ:

JavaScript is a full-featured programming language capable of executing logic, defining functions, and containing methods, comments, and dynamic expressions. JSON (JavaScript Object Notation) is a lightweight, language-independent data-interchange format consisting strictly of key-value pairs, arrays, strings, numbers, booleans, and null (with double-quoted keys and no functions or comments).

How JSON ties the stack together:

JSON acts as the universal contract between the frontend and backend. MongoDB stores data in a binary-JSON format (BSON), the Express REST API sends and receives HTTP payloads as JSON (express.json()), and the Angular SPA parses those JSON responses into TypeScript objects to render dynamic UI components.

Refactoring & Reusable UI Components

During development, code was refactored at several key stages to improve maintainability and efficiency:

Modularizing Express Routes and Controllers: Transitioned from monolithic HTML serving to separate app_server (customer views) and app_api (RESTful JSON endpoints) directories.

Database Integration: Replaced static JSON file data with Mongoose schemas and MongoDB queries so trip data persists dynamically.

Reusable Handlebars Partials & Angular Components: Extracted repeated layout elements (navigation headers and footers) into Handlebars partials (views/partials) and Angular components (such as trip cards and navigation bars).

Benefits of reusable UI components include:

Consistency: Guarantees a uniform look, feel, and behavior across the entire application.

Maintainability: Fixing a bug or updating a style in one component automatically propagates everywhere it is used.

Efficiency: Speeds up development by eliminating duplicate code (following the DRY — Don't Repeat Yourself principle).

Testing

HTTP Methods, API Endpoints, and Security

A full-stack REST API relies on standard HTTP methods to map actions to specific endpoints:

GET — Retrieve resources (e.g., listing all trips or fetching a single trip by code).

POST — Create new resources (e.g., registering a user, logging in, or adding a new trip).

PUT — Update an existing resource.

DELETE — Remove a resource.

Testing with Added Layers of Security:

Integrating Passport.js (passport-local) for credential verification and JSON Web Tokens (JWT) via express-jwt and jsonwebtoken introduced new challenges for testing. Public GET endpoints can be tested directly in a browser or API client, whereas protected administrative endpoints (POST, PUT, DELETE) require an Authorization: Bearer <token> header.

To test these effectively, you must first authenticate against the login endpoint to generate a signed JWT, verify that unauthenticated requests properly return a 401 Unauthorized response, and confirm that CORS headers allow the Angular SPA (localhost:4200) to communicate with the Express API.

Reflection

Professional Goals & Marketable Skills

Completing this full-stack project has directly supported my professional growth by giving me hands-on experience designing, building, securing, and documenting an end-to-end web application. Rather than working on isolated front-end or back-end snippets, I connected every layer of the MEAN stack into a cohesive product.

Key skills learned, developed, and mastered:

Full-Stack Architecture: Structuring Node.js/Express applications to serve both SSR Handlebars templates and RESTful JSON APIs.

NoSQL Database Management: Modeling and querying MongoDB collections with Mongoose.

SPA Development: Building responsive, component-driven admin interfaces with Angular and consuming REST APIs.

Authentication & Security: Implementing password hashing, Passport local strategy, stateless JWT authentication, environment variable management (dotenv), and CORS configuration.

API Testing & Debugging: Validating CRUD endpoints, HTTP status codes, and secured routes using API testing tools.
