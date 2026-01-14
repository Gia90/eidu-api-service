# EIDU API service

A minimal API service to support the EIDU learning platform. 

## Build and run

```
npm install 
npm run build
cp .env.example .env

# Run the service
npm run start
```

## Development

Run the following commands to configure the development environment:

```
npm install
cp .env.example .env

# Run service local with change watch
npm run dev
```

## Testing

```
npm run test
```

## Example queries

### User login

```
curl --request POST \
  --url http://127.0.0.1:5000/api/users/login \
  --header 'Content-Type: application/json' \
  --header 'User-Agent: insomnium/0.2.3-a' \
  --data '{
	"email": "student@example.com",
	"password": "pass1"
}'
```

###  Get user progress

```
curl --request GET \
  --url http://127.0.0.1:5000/api/users/1/progress \
  --header 'Authorization: Bearer mock-valid-token' \
  --header 'User-Agent: insomnium/0.2.3-a'
```

### Get user progress for specific courses

```
curl --request GET \
  --url 'http://127.0.0.1:5000/api/users/1/progress?courseIds=12345%2C67890' \
  --header 'Authorization: Bearer mock-valid-token' \
  --header 'User-Agent: insomnium/0.2.3-a'
```

### Update user progress

```
curl --request POST \
  --url http://127.0.0.1:5000/api/users/1/progress \
  --header 'Authorization: Bearer mock-valid-token' \
  --header 'Content-Type: application/json' \
  --header 'User-Agent: insomnium/0.2.3-a' \
  --data '[
	{
		"user_id": 1,
		"course_id": 121212,
		"score": 95,
		"completed_at": "2026-01-14T20:00:00Z",
		"ai_recommendations": []
	}
]'
```

### Get available courses

```
curl --request GET \
  --url http://127.0.0.1:5000/api/courses/ \
  --header 'Authorization: Bearer mock-valid-token' \
  --header 'User-Agent: insomnium/0.2.3-a'
```

## Limitations

The current implementation is not complete. Needed improvements:

- Add OpenAPI specification automatic generation
- Produce a Docker image as a final artifact
- Use docker compose to reacreate the infrastructure locally (partially done) and integrate it in the development/integration testing process
- Replace data source mocks and rely on sample data loaded in the local infrastructure
- Add pagination to responses
- Improve error handling: extend the Error prototype, add an "errorCode" property and handle any error by throwing them and catching all of them in the centrilized "errorHandler"
- Increase test coverage



