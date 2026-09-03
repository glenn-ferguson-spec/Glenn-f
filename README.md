# REST API with Automated Tests

A complete Node.js REST API example with comprehensive automated testing using Jest and Supertest.

## Features

- ✅ Express.js REST API server
- ✅ Complete CRUD operations (Create, Read, Update, Delete)
- ✅ Comprehensive Jest test suite
- ✅ API endpoint testing with Supertest
- ✅ Error handling and validation
- ✅ Test coverage reporting
- ✅ Environment configuration

## Project Structure

```
├── src/
│   ├── server.js              # Express API server
│   └── __tests__/
│       └── users.test.js      # API tests
├── jest.config.js             # Jest configuration
├── package.json               # Dependencies and scripts
├── .env.example               # Environment variables example
└── README.md                  # This file
```

## Installation

1. **Clone or extract the repository**

2. **Install dependencies:**
```bash
npm install
```

3. **Create .env file (optional):**
```bash
cp .env.example .env
```

## Running the Application

### Start the server:
```bash
npm start
```

Server will run on `http://localhost:3000`

### Development mode (with auto-reload):
```bash
npm run dev
```

## Running Tests

### Run all tests:
```bash
npm test
```

### Run tests in watch mode (re-runs on file changes):
```bash
npm run test:watch
```

### Run tests with coverage report:
```bash
npm run test:coverage
```

## API Endpoints

### Users Management

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/users` | Get all users |
| GET | `/api/users/:id` | Get user by ID |
| POST | `/api/users` | Create a new user |
| PUT | `/api/users/:id` | Update user by ID |
| DELETE | `/api/users/:id` | Delete user by ID |
| GET | `/api/health` | Health check |

### Example Requests

**Get all users:**
```bash
curl http://localhost:3000/api/users
```

**Create a new user:**
```bash
curl -X POST http://localhost:3000/api/users \
  -H "Content-Type: application/json" \
  -d '{"name":"John","email":"john@example.com"}'
```

**Update a user:**
```bash
curl -X PUT http://localhost:3000/api/users/1 \
  -H "Content-Type: application/json" \
  -d '{"name":"Jane","email":"jane@example.com"}'
```

**Delete a user:**
```bash
curl -X DELETE http://localhost:3000/api/users/1
```

## Test Coverage

The test suite includes 20+ test cases covering:

- ✅ Successful GET requests
- ✅ Successful POST requests with validation
- ✅ Successful PUT requests with partial updates
- ✅ Successful DELETE requests
- ✅ 404 error handling
- ✅ 400 error handling (validation)
- ✅ Response format validation
- ✅ Content-type handling
- ✅ Edge cases and error conditions

## Dependencies

### Runtime
- **express** - Web framework for building REST APIs
- **dotenv** - Load environment variables

### Development/Testing
- **jest** - JavaScript testing framework
- **supertest** - HTTP assertions library for testing APIs
- **nodemon** - Auto-reload server during development

## Next Steps

1. **Add more endpoints** - Extend the API with additional features
2. **Add database integration** - Replace in-memory storage with PostgreSQL, MongoDB, etc.
3. **Add authentication** - Implement JWT or session-based auth
4. **Add validation middleware** - Use libraries like Joi or Yup
5. **Add logging** - Implement logging with Winston or Pino
6. **Add CI/CD** - Set up GitHub Actions to run tests automatically

## Troubleshooting

**Tests not running?**
- Make sure Node.js is installed: `node --version`
- Install dependencies: `npm install`
- Clear Jest cache: `npm test -- --clearCache`

**Port already in use?**
- Change the PORT in `.env` file or use: `PORT=3001 npm start`

**Module not found errors?**
- Delete node_modules and reinstall: `rm -rf node_modules && npm install`

## License

MIT
