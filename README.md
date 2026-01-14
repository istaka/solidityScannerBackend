# Solidity Scanner Backend

A Node.js backend application built with Express.js, implementing MVC architecture with routes, controllers, services, and a generic AI service interface.

## Project Structure

```
solidityScannerBackend/
├── routes/
│   └── index.js              # Route definitions
├── controllers/
│   └── exampleController.js  # Request handlers
├── services/
│   ├── exampleService.js     # Business logic
│   └── aiService.js          # Generic AI service interface
├── app.js                     # Express app configuration
├── server.js                  # Server startup
├── .env.example              # Environment variables template
├── .gitignore                # Git ignore rules
├── package.json              # Project dependencies
└── README.md                 # This file
```

## Architecture

The application follows MVC (Model-View-Controller) architecture:

```
Client Request → Routes → Controllers → Services → AI Service (if needed) → Response
```

- **Routes**: Define API endpoints and map them to controllers
- **Controllers**: Handle HTTP requests/responses, input validation, and error handling
- **Services**: Contain business logic and data operations
- **AI Service**: Generic interface for AI operations, extensible for different providers

## Setup

1. Install dependencies:
```bash
npm install
```

2. Create a `.env` file from the example:
```bash
cp .env.example .env
```

3. Update `.env` with your configuration:
```env
PORT=3000
NODE_ENV=development
AI_API_KEY=your_api_key_here
AI_PROVIDER=openai
```

4. Start the server:
```bash
npm start
```

The server will run on `http://localhost:3000` (or the port specified in your `.env` file).

## API Endpoints

### Health Check
- `GET /api/health` - Check server health

### Example Endpoints
- `GET /api/examples` - Get all examples
- `GET /api/examples/:id` - Get example by ID
- `POST /api/examples` - Create a new example
- `PUT /api/examples/:id` - Update an example
- `DELETE /api/examples/:id` - Delete an example

## AI Service

The AI service (`services/aiService.js`) provides a generic interface for AI operations. It can be extended to work with different AI providers:


To implement a specific AI provider, extend the `AIService` class and implement the required methods.

## Development

- The project uses Express.js for the web framework
- Environment variables are managed with `dotenv`
- Error handling middleware is configured globally
- All routes are prefixed with `/api`

## License

ISC
