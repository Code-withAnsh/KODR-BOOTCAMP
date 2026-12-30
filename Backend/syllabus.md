# Backend Revision Syllabus

> Yeh syllabus poore `Backend` folder ke source code, project files aur available `.excalidraw` notes ko dekhkar banaya gaya hai. Hum isse isi order mein revise karenge: pehle concept, phir folder ka code, phir bugs/improvements, phir practice questions.

## Kaise padhna hai

- `[IN FOLDER]` = iska code ya diagram folder mein available hai.
- `[PARTIAL]` = concept/code ka kuch hissa hai, lekin complete production implementation nahi hai.
- `[NOT IN FOLDER]` = folder mein dedicated implementation nahi mila; isse hum revision ke dauraan separately padhenge.
- Har topic par pehle mental model, phir request-flow, phir code reading, phir khud se implementation.

---

## Series 0 — Foundation: Internet, Server aur HTTP

### 0.1 Client–server mental model `[IN FOLDER]`

- Frontend/client request bhejta hai.
- Server request receive karke processing karta hai.
- Server response client ko bhejta hai.
- Port, running process, request aur response.
- API frontend aur backend ke beech communication layer.
- Reference: `Day-01/server.js`, `Day-01/concept.excalidraw`, `summary.excalidraw`.

### 0.2 Raw Node.js HTTP server `[IN FOLDER]`

- `http.createServer()`.
- `req` aur `res` objects.
- `res.end()`.
- `server.listen()` aur callback.
- Reference: `Day-01`.

### 0.3 Protocols `[IN FOLDER]`

- HTTP/HTTPS.
- FTP.
- SMTP.
- WebSocket aur two-way communication.
- Reference: `Day-02/concept.excalidraw`.

### 0.4 HTTP methods aur REST API `[IN FOLDER]`

- GET: read.
- POST: create.
- PUT/PATCH: update.
- DELETE: remove.
- REST resource thinking.
- Reference: `Day-02`, `Day-03-CRUD`.

### 0.5 HTTP response fundamentals `[NOT IN FOLDER]`

- Status codes: 2xx, 3xx, 4xx, 5xx.
- Headers, content type aur response body.
- Idempotency, safe methods aur statelessness.
- CORS ka proper theory.

---

## Series 1 — Express.js

### 1.1 Express app setup `[IN FOLDER]`

- `express()`.
- `app.listen()`.
- `app.get()` aur `app.post()`.
- JSON body accept karne ke liye `express.json()`.
- Reference: `Day-02/server.js`.

### 1.2 Request data `[IN FOLDER]`

- `req.body`: client ka JSON data.
- `req.params`: dynamic URL value, jaise `/users/:id`.
- `req.query`: search/filter/pagination values.
- `req.file`/`req.files`: uploaded file data.
- Reference: `Day-02/concept.excalidraw`, `Day-03-CRUD`, `Day-06-Multer`.

### 1.3 Middleware `[IN FOLDER]`

- Middleware ka request pipeline mein role.
- Built-in middleware: `express.json()`.
- Cookie parser.
- Authentication middleware.
- File-upload middleware.
- `next()` ka role.

### 1.4 Express architecture `[PARTIAL]`

- App, routes, controllers, models, config, utils.
- MVC/layered/service-based structure ka basic idea.
- Reference: `Day-04/concept.excalidraw`, `Day-05` onward.

### 1.5 Express topics `[NOT IN FOLDER]`

- Central error-handling middleware ka complete pattern.
- 404 not-found middleware.
- Async error wrapper.
- Router-level middleware aur middleware ordering.
- Request logging.
- Graceful shutdown.

---

## Series 2 — CRUD aur REST Resource Design

### 2.1 In-memory CRUD `[IN FOLDER]`

- Create with POST.
- Read with GET.
- Update with PUT.
- Delete with DELETE.
- `map`, `filter`, spread operator.
- URL param se target resource identify karna.
- Reference: `Day-03-CRUD/script.js`, `summary.excalidraw`.

### 2.2 PUT vs PATCH `[IN FOLDER]`

- PUT: complete resource replacement ka idea.
- PATCH: partial update ka idea.
- Folder ke code mein PUT partial merge jaisa use hua hai; is implementation mismatch ko revise karna hai.

### 2.3 CRUD topics `[NOT IN FOLDER]`

- Proper resource naming and nested resources.
- Consistent JSON response format.
- Input validation aur duplicate handling.
- Sorting, filtering aur pagination ka reusable CRUD pattern.
- Soft delete, restore aur audit fields.

---

## Series 3 — MongoDB aur Mongoose

### 3.1 Database fundamentals `[IN FOLDER]`

- Relational vs non-relational databases.
- SQL/MySQL/PostgreSQL ka high-level comparison.
- MongoDB documents/collections ka idea.
- MongoDB Atlas, Compass aur storage/provider/visualization distinction.
- Reference: `Day-04-DB/concept.excalidraw`.

### 3.2 Mongoose connection `[IN FOLDER]`

- `mongoose.connect()`.
- Environment variable se `MONGO_URI`.
- Async DB connection.
- Server ko DB ready hone ke baad start karna.
- Reference: `Day-04-DB`, `Day-05-Authentication`, `Day-07-Acess-Refresh`.

### 3.3 Schema aur Model `[IN FOLDER]`

- Schema as data contract.
- Model as database operation boundary.
- Types, `required`, `unique`, `minlength`, `enum`.
- `create`, `find`, `findOne`, `findById`, `save`.
- References: `Day-04-DB/src/models`, all later projects.

### 3.4 MongoDB/Mongoose topics `[NOT IN FOLDER]`

- Full read/update/delete API with Mongoose.
- `populate()` and relation patterns in a dedicated lesson.
- Mongoose validation errors and duplicate-key errors.
- Hooks/middleware: `pre` and `post`.
- Instance/static methods and virtuals.
- Transactions and sessions.
- Schema indexes in code.
- Query performance and explain plans.
- MongoDB replica sets, backups and production deployment.

---

## Series 4 — Environment, Project Structure aur Async JavaScript

### 4.1 Environment configuration `[IN FOLDER]`

- `dotenv` / `dotenv/config`.
- Secrets ko source code se bahar rakhna.
- Config module banana.
- `PORT`, `MONGO_URI`, JWT secrets.
- References: `src/config/config.js`, `src/config/db.js` across projects.

### 4.2 Async programming `[IN FOLDER]`

- Promise-returning DB operations.
- `async/await`.
- `try/catch`.
- Startup sequence: connect DB, then listen.
- CommonJS mein top-level await limitation.
- Reference: `summary.excalidraw`, `Day-07`.

### 4.3 Async/error topics `[NOT IN FOLDER]`

- Event loop, call stack, microtask queue and non-blocking I/O in depth.
- Promise combinators: `all`, `allSettled`, `race`, `any`.
- Timeouts, retries and cancellation.
- Structured logging and observability.

---

## Series 5 — Authentication aur Authorization

### 5.1 Registration/login flow `[IN FOLDER]`

- User registration.
- Existing email check.
- Password hashing with bcrypt.
- Login with password comparison.
- JWT generate karna.
- Reference: `Day-05-Authentication`, `Day-Practice`, `Authentication-practice`.

### 5.2 Password security `[IN FOLDER]`

- Plain password DB mein store nahi karna.
- Hash vs encryption.
- `bcrypt.hash()`.
- `bcrypt.compare()`.

### 5.3 JWT `[IN FOLDER]`

- Header, payload, signature.
- Secret se sign aur verify.
- Access token se identity carry karna.
- `Authorization: Bearer <token>`.
- Protected route.
- Reference: `Day-05`, `Day-07`, `Day-08`, `Authentication-practice`.

### 5.4 Authentication middleware `[IN FOLDER]`

- Token read karna.
- Token verify karna.
- User find karna.
- `req.user` attach karna.
- Controller tak request pass karna.
- Authentication vs authorization.

### 5.5 Access/refresh token lifecycle `[IN FOLDER]`

- Short-lived access token.
- Long-lived refresh token.
- Refresh endpoint flow.
- Cookie storage aur `cookie-parser`.
- HttpOnly cookie ka benefit.
- Token theft ka blast radius.
- Rotation/revocation ka conceptual explanation.
- References: `Day-07-Acess-Refresh/concept.excalidraw`, `Day-08-Implem-token`, `summary.excalidraw`.

### 5.6 Auth topics `[PARTIAL]`

- Refresh token issue/store ka basic code hai, lekin complete secure rotation/reuse detection verify karni hai.
- Logout/revoke session ka complete flow missing/partial hai.
- Frontend auth context aur Axios interceptor ka basic code hai.

### 5.7 Auth topics `[NOT IN FOLDER]`

- Authorization roles/permissions: user, admin, owner.
- 401 vs 403 ka complete API policy.
- CSRF protection.
- Secure cookie flags: `httpOnly`, `secure`, `sameSite`, domain/path.
- XSS prevention and token strategy trade-offs.
- Email verification.
- Forgot/reset password.
- OAuth/social login.
- MFA/2FA.
- Session/device management.
- Rate limiting and brute-force protection.

---

## Series 6 — File Upload aur External Storage

### 6.1 Multipart upload `[IN FOLDER]`

- JSON aur binary file ka difference.
- `multipart/form-data`.
- Multer.
- `memoryStorage`/uploaded file buffer ka flow.
- `single()` upload.
- ImageKit integration.
- File URL ko DB mein store karna.
- Reference: `Day-06-Multer`, `summary.excalidraw`.

### 6.2 Upload topics `[NOT IN FOLDER]`

- File type/size validation.
- Secure filename and content sniffing.
- Disk storage cleanup.
- Multiple-file upload.
- Image resizing/compression/thumbnails.
- S3/Cloudinary comparison.
- Private files, signed URLs and CDN caching.
- Virus scanning and upload abuse protection.

---

## Series 7 — Validation aur API Safety

### 7.1 Validation vs verification `[IN FOLDER]`

- Validation: input ka format/type sahi hai ya nahi.
- Verification: data/identity sach mein valid hai ya nahi.
- Email format aur duplicate email examples.
- Reference: `Day-10- Express Validator /concept.excalidraw`.

### 7.2 Express Validator `[PARTIAL]`

- Day folder aur concept diagram available hai.
- Is folder scan mein complete validator implementation/dependency nahi mili; therefore is topic ko practically complete karna hai.

### 7.3 Safety topics `[NOT IN FOLDER]`

- `express-validator` chains and reusable validation middleware.
- Mongoose validation vs request validation.
- Sanitization and NoSQL injection prevention.
- Helmet/security headers.
- CORS allowlist.
- Rate limiting, request size limits and abuse prevention.
- Secrets management and key rotation.

---

## Series 8 — URL Shortener Project

### 8.1 URL shortener `[IN FOLDER]`

- URL model.
- Short code generation.
- Redirect/resource lookup flow.
- Auth/config/db separation.
- CORS and cookie-related dependencies.
- Frontend-backend integration.
- Reference: `Day-09-Url-shortner`.

### 8.2 URL shortener improvements `[NOT IN FOLDER]`

- URL validation and malicious URL checks.
- Collision-safe short-code generation with unique index.
- Expiry, custom aliases and ownership.
- Click analytics and rate limiting.
- Redirect status code choices.

---

## Series 9 — Aggregation Pipeline aur Indexing

### 9.1 Aggregation mental model `[IN FOLDER]`

- Har stage ka output next stage ka input hota hai.
- Intermediate result generally permanently save nahi hota.
- `$out`/`$merge` ka conceptual mention.
- Reference: `Day-11- Aggregation Pipeline`, `aggregation/aggregation.excalidraw`, `aggregation/README.md`.

### 9.2 Aggregation stages `[IN FOLDER]`

- `$match` and query operators: `$or`, `$and`, `$gt`, `$gte`, `$lt`, `$lte`.
- `$group` and accumulators.
- `$project`: include, exclude, rename and computed fields.
- `$sort`.
- `$limit`.
- `$skip` and pagination.
- `$unwind`.
- `$lookup` for collection join.
- `$graphLookup` for follow/network traversal.
- `$addFields`.
- `$unset`.
- `$replaceRoot`.
- `$count`.
- `$sample`.
- `$facet` for parallel pipelines.
- `$bucket` and `$bucketAuto`.
- Reference: `aggregation/src/controllers/aggregation.controller.js` and routes.

### 9.3 Indexing `[IN FOLDER]`

- Large collection mein full scan problem.
- Email/username index ka use case.
- Ascending/descending index.
- B-tree mental model.
- Reference: `Day-12-Indexing/concept.excalidraw`.

### 9.4 Database performance topics `[NOT IN FOLDER]`

- `explain()` and winning plan.
- Compound indexes and index order.
- Unique, sparse, partial and TTL indexes.
- Index selectivity and write overhead.
- Aggregation optimization and early `$match`.
- Cursor pagination vs skip pagination.

---

## Series 10 — Real Projects: Instagram aur Zomato

### 10.1 Instagram-style backend `[IN FOLDER]`

- Auth routes/controllers.
- User and post models.
- Posts and comments routes.
- Async handler utility.
- Relationship-oriented API thinking.
- Reference: `Day-Insta-project`.

### 10.2 Zomato-style backend `[IN FOLDER]`

- Auth.
- Restaurants.
- Menu items.
- Orders.
- Reviews.
- Analytics.
- Auth and error middleware.
- Ownership utility.
- Pagination utility.
- Token utility.
- Seed data and seed script.
- Reference: `Day-13-Zomato/server`.

### 10.3 Project architecture topics `[PARTIAL]`

- Controllers/routes/models separation.
- Ownership checks.
- Pagination helper.
- Central error middleware ka use.
- Seed workflow.
- Complete business rules, test coverage and production hardening ko verify karna baaki hai.

### 10.4 Production project topics `[NOT IN FOLDER]`

- Service/repository layer with clear boundaries.
- Order state machine and idempotency.
- Inventory consistency.
- Transactions for order/payment flows.
- Search with MongoDB text/search engine.
- Caching with Redis.
- Background jobs/queues.
- Notifications: email/SMS/push.
- Automated tests and API contract tests.
- Docker, CI/CD and deployment.
- Monitoring, metrics and tracing.

---

## Series 11 — Payments

### 11.1 Payment gateway mental model `[IN FOLDER]`

- User → server → DB → Razorpay flow.
- Product detail fetch.
- Amount server-side decide karta hai.
- Razorpay order ID.
- Payment ID.
- Payment verify hone ke baad order status.
- `initialise`, `order_placed`, `failed` states.
- Reference: `Day-14-Payment-gateway/concept.excalidraw`.

### 11.2 Razorpay project `[PARTIAL]`

- Dedicated folder aur app/server setup available hai.
- Complete payment implementation/webhook flow folder scan mein clearly complete nahi mila.
- Reference: `Day-15-Razorpay`.

### 11.3 Payments `[NOT IN FOLDER]`

- Razorpay SDK order creation.
- Signature verification.
- Webhook verification and idempotency.
- Never trust client amount.
- Payment/order state reconciliation.
- Refunds, partial refunds and failed/retried payments.
- Double-payment prevention.
- PCI/security considerations.

---

## Series 12 — Frontend Integration Revision

### 12.1 React API integration `[IN FOLDER]`

- Axios client.
- Vite proxy.
- `withCredentials`.
- React Router.
- React Hook Form.
- Auth context.
- Access token request interceptor.
- Register/profile flow.
- References: `Authentication-practice/frontend`, `Day-08-Implem-token/frontend`, `Day-09-Url-shortner/frontend`, `Day-Practice/frontend`.

### 12.2 Frontend integration gaps `[NOT IN FOLDER]`

- Refresh-token interceptor with retry queue.
- Global loading/error states.
- Protected routes.
- Logout and auth persistence.
- CSRF-aware cookie flow.
- API response typing with TypeScript.

---

## Recommended Revision Order

1. `Day-01` — server, request, response.
2. `Day-02` — Express, routes, middleware, HTTP methods.
3. `Day-03-CRUD` — in-memory CRUD and PUT/PATCH.
4. `Day-04-DB` — MongoDB, Mongoose, schema/model, async startup.
5. `Day-05-Authentication` — registration, bcrypt, JWT middleware.
6. `Day-06-Multer` — multipart upload and ImageKit.
7. `Day-07-Acess-Refresh` — token lifecycle and security.
8. `Day-08-Implem-token` + `Authentication-practice` — backend/frontend integration.
9. `Day-09-Url-shortner` — complete small product flow.
10. `Day-10- Express Validator ` — validation and sanitization.
11. `Day-11- Aggregation Pipeline` + `aggregation` — aggregation deeply.
12. `Day-12-Indexing` — query performance and indexes.
13. `Day-Insta-project` — social backend revision.
14. `Day-13-Zomato` — multi-domain backend architecture.
15. `Day-14-Payment-gateway` + `Day-15-Razorpay` — payment lifecycle.
16. `Not in folder` topics — error handling, testing, security, deployment, Redis, queues, transactions and production design.

## Har topic ka revision format

1. Concept ko apni language mein explain karo.
2. Request ka complete flow draw karo: client → middleware → route → controller → model/service → DB/external service → response.
3. Folder ke code ko line-by-line padho.
4. Existing bugs/limitations note karo.
5. Same feature blank file se dobara banao.
6. Postman/API tests likho.
7. Interview questions aur edge cases solve karo.

## Overall status

Folder mein backend journey ka strong beginner-to-intermediate path covered hai: HTTP → Express → CRUD → MongoDB → auth → uploads → tokens → projects → aggregation → payments. Sabse bade revision gaps production-grade validation, centralized errors, authorization, security hardening, testing, transactions, payment verification, caching/queues aur deployment hain. Inhe hum `NOT IN FOLDER` series ke roop mein baad mein systematically padhenge.
