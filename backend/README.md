# User Registration Endpoint Documentation

## Endpoint

```
POST /user/register
```

## Description

This endpoint allows a new user to register by providing their first name, last name, email, and password. The password is securely hashed before storing. On successful registration, a JWT token and user data are returned.

## Request Body

Send a JSON object with the following structure:

```json
{
  "fullname": {
    "firstname": "John",
    "lastname": "Doe"
  },
  "email": "john.doe@example.com",
  "password": "yourpassword"
}
```

### Field Requirements

- `fullname.firstname`: Required, string, minimum 3 characters.
- `fullname.lastname`: Optional, string, minimum 3 characters if provided.
- `email`: Required, valid email format.
- `password`: Required, string, minimum 6 characters.

## Responses

### Success

- **Status Code:** `201 Created`
- **Body:**
  ```json
  {
    "token": "<JWT_TOKEN>",
    "user": {
      "_id": "user_id",
      "fullname": {
        "firstname": "John",
        "lastname": "Doe"
      },
      "email": "john.doe@example.com"
      // other user fields
    }
  }
  ```

### Validation Error

- **Status Code:** `400 Bad Request`
- **Body:**
  ```json
  {
    "errors": [
      {
        "msg": "Invalid Email",
        "param": "email",
        "location": "body"
      },
      {
        "msg": "First name must be at least 3 character long",
        "param": "fullname.firstname",
        "location": "body"
      },
      {
        "msg": "Password must be at least 6 character long",
        "param": "password",
        "location": "body"
      }
    ]
  }
  ```

### Example Request

```bash
curl -X POST http://localhost:3000/user/register \
  -H "Content-Type: application/json" \
  -d '{
    "fullname": {"firstname": "John", "lastname": "Doe"},
    "email": "john.doe@example.com",
    "password": "yourpassword"
  }'
```

---

**Note:** The endpoint returns a JWT token for authentication