from django.urls import reverse
from rest_framework.test import APITestCase
from rest_framework import status
from django.contrib.auth import get_user_model

User = get_user_model()

class TestAuthEndpoints(APITestCase):
    def setUp(self):
        self.register_url = reverse('register')         # correct name from urls.py
        self.login_url = reverse('token_obtain_pair')   # correct name
        self.refresh_url = reverse('token_refresh')     # correct name

    def test_user_registration(self):
        data = {
            "username": "testuser",
            "email": "test@example.com",
            "password": "testpassword123"
        }
        response = self.client.post(self.register_url, data, format="json")
        self.assertEqual(response.status_code, status.HTTP_201_CREATED)
        self.assertTrue(User.objects.filter(username="testuser").exists())

    def test_user_login(self):
        User.objects.create_user(username="testuser", email="test@example.com", password="testpassword123")
        data = {
            "username": "testuser",
            "password": "testpassword123"
        }
        response = self.client.post(self.login_url, data, format="json")
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertIn("access", response.data)
        self.assertIn("refresh", response.data)

    def test_token_refresh(self):
        user = User.objects.create_user(username="testuser", email="test@example.com", password="testpassword123")
        login_response = self.client.post(self.login_url, {"username": "testuser", "password": "testpassword123"}, format="json")
        refresh_token = login_response.data["refresh"]

        response = self.client.post(self.refresh_url, {"refresh": refresh_token}, format="json")
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertIn("access", response.data)
