````markdown
Sample responses for endpoints

POST /auth/register
{
  "id": "uuid",
  "username": "admin",
  "role": "admin",
  "createdAt": "2025-11-23T00:00:00.000Z"
}

POST /auth/login
{
  "access_token": "jwt.token.here"
}

GET /students?page=1&limit=10&search=ali
{
  "data": [
    {
      "id": "uuid",
      "firstName": "Ali",
      "lastName": "Khan",
      "email": "ali@example.com",
      "phone": null,
      "photoPath": null,
      "group": { "id":"g-uuid", "title":"Group A", "fee":"100.00" },
      "createdAt": "2025-11-23T00:00:00.000Z"
    }
  ],
  "total": 1,
  "page": 1,
  "limit": 10
}

POST /payments
{
  "id": "uuid",
  "amount": "100.00",
  "date": "2025-11-23",
  "student": { "id":"s-uuid", "firstName":"Ali" },
  "group": { "id":"g-uuid", "title":"Group A" },
  "createdAt": "2025-11-23T00:00:00.000Z"
}

GET /groups/:id/summary
{
  "teacher": { "id":"t-uuid", "name":"John Doe" },
  "totalStudents": 2,
  "paidCount": 1,
  "unpaidCount": 1,
  "unpaidStudents": [ { "id":"s-uuid", "firstName":"Sara" } ]
}

POST /attendance
{
  "total": 2,
  "present": 1,
  "absent": [ { "id":"s-uuid", "firstName":"Sara" } ]
}

GET /reports/summary?year=2025&month=11
{
  "totalStudents": 10,
  "totalGroups": 3,
  "totalPayments": 1500,
  "monthly": [ { "day":"2025-11-01", "amount": 100 }, { "day":"2025-11-02", "amount": 200 } ]
}