import pytest
from unittest.mock import MagicMock, patch
from app.services.ai_service import analyze_log, _detect_language


def test_detect_language_python():
    assert _detect_language("Traceback (most recent call last):") == "python"


def test_detect_language_javascript():
    assert _detect_language("TypeError: Cannot read property") == "javascript"


def test_detect_language_unknown():
    assert _detect_language("Some random log message") == "unknown"


def test_analyze_log_returns_error_on_exception():
    with patch("app.services.ai_service._get_client") as mock_get_client:
        mock_get_client.side_effect = Exception("API error")
        result = analyze_log("some log", "paste")

    assert result["source"] == "paste"
    assert "خطأ في الاتصال" in result["analysis"]


def test_analyze_log_success():
    mock_response = MagicMock()
    mock_response.text = "**ملخص المشكلة**\nهذا هو التحليل"

    with patch("app.services.ai_service._get_client") as mock_get_client:
        mock_client = MagicMock()
        mock_client.models.generate_content.return_value = mock_response
        mock_get_client.return_value = mock_client

        result = analyze_log("Error: something broke", "paste")

    assert result["source"] == "paste"
    assert "ملخص المشكلة" in result["analysis"]
