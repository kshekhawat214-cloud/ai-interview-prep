import requests

response = requests.post("http://localhost:8000/api/v1/auth/register", json={
    "full_name": "Panda Test",
    "email": "test_panda@gmail.com",
    "password": "password123"
})

print(response.status_code)
print(response.text)
