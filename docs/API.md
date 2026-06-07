# Investment Advisory Platform - API Documentation

## Base URL

http://localhost:5000/api


## Authentication
All authenticated endpoints require a JWT token in the Authorization header:

Authorization: Bearer <token>


## Endpoints

### Authentication

#### Register User

POST /auth/register Content-Type: application/json

{ "fullName": "John Doe", "email": "john@example.com", "password": "securepassword", "role": "investor" }

Response: { "message": "User registered successfully", "token": "jwt_token", "user": { ...user data } }


#### Login

POST /auth/login Content-Type: application/json

{ "email": "john@example.com", "password": "securepassword" }

Response: { "message": "Login successful", "token": "jwt_token", "user": { ...user data } }


### IPOs

#### Get All IPOs

GET /ipos

Response: [ ...list of ipos ]


#### Get Single IPO
GET /ipos/:id

Response: { ...ipo data }


#### Get Recommended IPOs

GET /ipos/recommendations/list

Response: [ ...recommended ipos ]


### Portfolio

#### Get Portfolio

GET /portfolio Authorization: Bearer <token>

Response: { "userId": 1, "holdings": [ ...holdings ], "totalValue": 4310, "cashBalance": 10000 }


#### Buy Shares

POST /portfolio/buy Authorization: Bearer <token> Content-Type: application/json

{ "ipoId": 1, "shares": 100, "price": 25 }


#### Sell Shares

POST /portfolio/sell Authorization: Bearer <token> Content-Type: application/json

{ "ipoId": 1, "shares": 50, "price": 28 }
### Advisors

#### Get All Advisors
GET /advisors

Response: [ ...advisors ]

#### Get Advisor by ID

GET /advisors/:id

Response: { ...advisor data }


### Consultations

#### Book Consultation

POST /consultations Authorization: Bearer <token> Content-Type: application/json

{ "advisorId": 1, "date": "2024-06-20", "time": "14:00", "topic": "IPO Investment Strategy" }


#### Get My Consultations

GET /consultations Authorization: Bearer <token>

Response: [ ...consultations ]


#### Cancel Consultation

DELETE /consultations/:id Authorization: Bearer <token>


### Payments

#### Create Payment Intent

POST /payments/create-intent Authorization: Bearer <token> Content-Type: application/json

{ "amount": 1000, "currency": "usd", "description": "Purchase shares" }

Response: { "clientSecret": "pi_...", "paymentIntentId": "pi_..." }


#### Confirm Payment
POST /payments/confirm Authorization: Bearer <token> Content-Type: application/json

{ "paymentIntentId": "pi_..." }


## Error Responses

All errors return appropriate HTTP status codes:
- `400` - Bad Request
- `401` - Unauthorized
- `404` - Not Found
- `500` - Internal Server Error

```json
{
  "error": {
    "message": "Error description",
    "statusCode": 400,
    "timestamp": "2024-06-07T12:00:00Z"
  }
}


