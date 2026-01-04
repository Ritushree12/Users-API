# Users Management API

A RESTful API for managing user records, developed with Node.js and Express.js.

## Installation

```bash
cd users-api
npm install
```

## Usage

Start the server:

```bash
node server.js
```

Server runs on `http://localhost:3000`

## API Endpoints

### Get All Users

- **GET** `/users`
- Returns array of all users

### Get User by ID

- **GET** `/users/:id`
- Returns user object or 404 if not found

### Create User

- **POST** `/user`
- Body: `{ "id": "string", "firstName": "string", "lastName": "string", "hobby": "string" }`
- Returns 201 on success, 400 for validation errors

### Update User

- **PUT** `/user/:id`
- Body: Complete user object
- Returns 200 on success, 404 if not found, 400 for validation errors

### Delete User

- **DELETE** `/user/:id`
- Returns 200 on success, 404 if not found

## User Schema

```json
{
  "id": "1",
  "firstName": "Ritushree",
  "lastName": "L",
  "hobby": "Car driving"
}
```

## Testing

Test the API using Postman or Thunder Client. All endpoints require proper JSON content-type headers.

## API Testing Screenshots

The following screenshots demonstrate the API functionality and error handling:

### GET Operations

- **GET All Users**: ![GET All Users](screenshots/get_all_users.png)
- **GET User by ID (Success)**: ![GET User Success](screenshots/get_user_by_id_success.png)
- **GET User by ID (Not Found)**: ![GET User Not Found](screenshots/get_user_by_id_not_found.png)

### POST Operations

- **POST User (Success)**: ![POST User Success](screenshots/post_user_success.png)
- **POST User (Validation Error)**: ![POST User Validation Error](screenshots/post_user_validation_error.png)

### PUT Operations

- **PUT User (Success)**: ![PUT User Success](screenshots/put_user_success.png)
- **PUT User (Not Found)**: ![PUT User Not Found](screenshots/put_user_not_found.png)
- **PUT User (Invalid Data)**: ![PUT User Invalid](screenshots/put%20invalid.png)

### DELETE Operations

- **DELETE User (Success)**: ![DELETE User Success](screenshots/delete_user_success.png)
- **DELETE User (Not Found)**: ![DELETE User Not Found](screenshots/delete_user_not_found.png)

## Project Structure

```
users-api/
├── screenshots/      # API testing screenshots
├── package.json      # Dependencies
├── server.js         # Main application
└── README.md         # Documentation
```
