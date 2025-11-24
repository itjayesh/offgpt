# OffGPT API Documentation

Base URL: `http://localhost:5000/api/v1`

## Authentication

Most endpoints require authentication using JWT tokens. Include the token in the Authorization header:

```
Authorization: Bearer YOUR_JWT_TOKEN
```

## Endpoints

### Auth

#### Register
```http
POST /auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

Response:
```json
{
  "status": "success",
  "data": {
    "user": {
      "id": "uuid",
      "name": "John Doe",
      "email": "john@example.com",
      "plan": "free"
    },
    "token": "jwt_token"
  }
}
```

#### Login
```http
POST /auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}
```

### Chatbots

#### Create Chatbot
```http
POST /chatbots
Authorization: Bearer TOKEN
Content-Type: application/json

{
  "name": "Customer Support Bot",
  "description": "Handles customer queries",
  "type": "customer_support",
  "settings": {
    "model": "gpt-4-turbo-preview",
    "temperature": 0.7,
    "systemPrompt": "You are a helpful customer support assistant"
  }
}
```

#### List Chatbots
```http
GET /chatbots
Authorization: Bearer TOKEN
```

#### Chat with Bot
```http
POST /chatbots/:id/chat
Authorization: Bearer TOKEN
Content-Type: application/json

{
  "message": "Hello, I need help",
  "conversationId": "optional-uuid"
}
```

Response:
```json
{
  "status": "success",
  "data": {
    "response": {
      "message": "Hello! How can I assist you today?",
      "conversationId": "uuid",
      "metadata": {
        "tokens": 150,
        "responseTime": 1200
      }
    }
  }
}
```

### Integrations

#### Create Integration
```http
POST /integrations
Authorization: Bearer TOKEN
Content-Type: application/json

{
  "name": "Zomato API",
  "provider": "zomato",
  "credentials": {
    "apiKey": "your_api_key"
  }
}
```

#### Test Integration
```http
POST /integrations/:id/test
Authorization: Bearer TOKEN
```

### Excel Tools

#### Generate Formula
```http
POST /excel/generate-formula
Authorization: Bearer TOKEN
Content-Type: application/json

{
  "description": "Sum all values in column A if column B is greater than 100"
}
```

Response:
```json
{
  "status": "success",
  "data": {
    "formula": "=SUMIF(B:B,\">100\",A:A)"
  }
}
```

#### Validate Data
```http
POST /excel/validate-data
Authorization: Bearer TOKEN
Content-Type: application/json

{
  "data": [
    {"email": "test@example.com", "age": 25},
    {"email": "invalid-email", "age": -5}
  ],
  "rules": ["email must be valid", "age must be positive"]
}
```

## Error Responses

All errors follow this format:

```json
{
  "status": "error",
  "message": "Error description"
}
```

Common status codes:
- 200: Success
- 201: Created
- 400: Bad Request
- 401: Unauthorized
- 403: Forbidden
- 404: Not Found
- 500: Internal Server Error

## Rate Limiting

- Default: 100 requests per 15 minutes
- Auth endpoints: 5 requests per 15 minutes

Exceeded limits return 429 status code.
