"""Tests for system routes: health check."""

from fastapi.testclient import TestClient

from backend.server import app

client = TestClient(app)


class TestHealth:
    """Tests for health check endpoint."""

    def test_health_check_success(self):
        """Test successful health check."""
        response = client.get("/api/system/health")

        assert response.status_code == 200
        data = response.json()
        assert data["status"] == "healthy"
        assert "timestamp" in data

    def test_health_check_timestamp_format(self):
        """Test that health check returns ISO formatted timestamp."""
        response = client.get("/api/system/health")

        assert response.status_code == 200
        data = response.json()
        assert "T" in data["timestamp"]


class TestSystemRoutes:
    """Tests for system route registration."""

    def test_system_routes_exist(self):
        """Test that system routes are registered."""
        from backend.routes.system import router as system_router

        assert system_router is not None

        response = client.get("/api/system/health")
        assert response.status_code == 200


class TestAppMaker24Routes:
    """Tests for AppMaker24 integration routes."""

    def test_appmaker24_integration_route(self):
        """Test AppMaker24 integration route."""
        response = client.get("/api/integrations/appmaker24")

        assert response.status_code == 200
        data = response.json()
        assert data["brand"] == "maligeeAi"
        assert data["platform"] == "AppCreator24"
        assert "appmaker24" in data["aliases"]
        assert "appcreator24" in data["aliases"]
        assert "webview_menus" in data
        assert len(data["webview_menus"]) == 4
        assert "docs" in data

    def test_appmaker24_integration_default_values(self):
        """Test AppMaker24 integration returns public URLs."""
        response = client.get("/api/integrations/appmaker24")

        assert response.status_code == 200
        data = response.json()
        assert data["public_web_url"]
        assert data["api_url"].endswith("/api")
        assert data["android_shell_url"]


class TestCORS:
    """Tests for CORS configuration."""

    def test_cors_headers(self):
        """Test that CORS headers are present."""
        response = client.get(
            "/api/system/health",
            headers={"Origin": "http://localhost:3000"},
        )

        assert response.status_code == 200
        assert "access-control-allow-origin" in response.headers

    def test_cors_custom_origins(self):
        """Test CORS preflight succeeds for configured origins."""
        response = client.options(
            "/api/system/health",
            headers={
                "Origin": "http://localhost:3000",
                "Access-Control-Request-Method": "GET",
            },
        )
        assert response.status_code in (200, 204)
