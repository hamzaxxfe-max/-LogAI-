import pytest


@pytest.mark.asyncio
async def test_health(client):
    resp = await client.get("/api/health")
    assert resp.status_code == 200
    assert resp.json() == {"status": "ok"}


@pytest.mark.asyncio
async def test_analyze_validates_empty_log(client):
    resp = await client.post("/api/analyze", json={"log_text": ""})
    assert resp.status_code == 422
