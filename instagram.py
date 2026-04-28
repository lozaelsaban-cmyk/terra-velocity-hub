"""
Instagram Graph API client module.

Provides:
  - reply_to_comment(comment_id, message, access_token)
  - send_dm(instagram_user_id, message, access_token, ig_account_id)
  - get_post_details(post_id, access_token)

All functions use exponential backoff for rate-limit (429) and transient
5xx errors.  Access tokens are never printed in logs.
"""

import logging
import time
from typing import Any, Optional

import httpx

logger = logging.getLogger(__name__)

# ---------------------------------------------------------------------------
# Constants
# ---------------------------------------------------------------------------
GRAPH_API_BASE = "https://graph.facebook.com/v19.0"
MAX_RETRIES = 4
INITIAL_BACKOFF = 1.0  # seconds


# ---------------------------------------------------------------------------
# Internal helpers
# ---------------------------------------------------------------------------

def _safe_token(token: str) -> str:
    """Return a redacted token for safe logging."""
    if not token or len(token) < 10:
        return "***"
    return token[:6] + "…" + token[-4:]


def _is_retryable(status_code: int) -> bool:
    """Return True for status codes that warrant a retry."""
    return status_code in (429, 500, 502, 503, 504)


def _get_client() -> httpx.Client:
    """Return a reusable synchronous HTTPX client."""
    return httpx.Client(timeout=15.0)


def _make_request(
    method: str,
    url: str,
    client: Optional[httpx.Client] = None,
    **kwargs: Any,
) -> dict[str, Any]:
    """
    Execute an HTTP request with exponential backoff on retryable errors.

    Returns a dict with keys:
      - success (bool)
      - data    (dict | None)
      - status_code (int)
      - error   (str | None)
    """
    owns_client = client is None
    if owns_client:
        client = _get_client()

    backoff = INITIAL_BACKOFF
    last_error: str = "Unknown error"

    try:
        for attempt in range(1, MAX_RETRIES + 1):
            try:
                response = client.request(method, url, **kwargs)
                logger.debug(
                    "Graph API %s %s -> %d (attempt %d)",
                    method.upper(),
                    url.split("?")[0],  # strip query string (may contain token)
                    response.status_code,
                    attempt,
                )

                if response.status_code == 200:
                    return {"success": True, "data": response.json(), "status_code": 200, "error": None}

                if _is_retryable(response.status_code) and attempt < MAX_RETRIES:
                    logger.warning(
                        "Retryable error %d on attempt %d/%d — backing off %.1fs",
                        response.status_code,
                        attempt,
                        MAX_RETRIES,
                        backoff,
                    )
                    time.sleep(backoff)
                    backoff *= 2
                    continue

                # Non-retryable or final attempt
                try:
                    error_body = response.json()
                except Exception:
                    error_body = response.text

                last_error = str(error_body)
                logger.error(
                    "Graph API error %d: %s",
                    response.status_code,
                    last_error[:400],
                )
                return {
                    "success": False,
                    "data": None,
                    "status_code": response.status_code,
                    "error": last_error,
                }

            except httpx.TransportError as exc:
                last_error = str(exc)
                if attempt < MAX_RETRIES:
                    logger.warning(
                        "Transport error on attempt %d/%d: %s — backing off %.1fs",
                        attempt,
                        MAX_RETRIES,
                        exc,
                        backoff,
                    )
                    time.sleep(backoff)
                    backoff *= 2
                else:
                    logger.error("Transport error after %d attempts: %s", MAX_RETRIES, exc)

    finally:
        if owns_client:
            client.close()

    return {"success": False, "data": None, "status_code": 0, "error": last_error}


# ---------------------------------------------------------------------------
# Public API functions
# ---------------------------------------------------------------------------

def reply_to_comment(
    comment_id: str,
    message: str,
    access_token: str,
    client: Optional[httpx.Client] = None,
) -> dict[str, Any]:
    """
    Post a public reply to an Instagram comment.

    Graph API:  POST /{comment-id}/replies
    Required permission: instagram_manage_comments
    """
    url = f"{GRAPH_API_BASE}/{comment_id}/replies"
    logger.info("Replying to comment %s (token=%s)", comment_id, _safe_token(access_token))

    result = _make_request(
        "POST",
        url,
        client=client,
        data={"message": message, "access_token": access_token},
    )

    if result["success"]:
        logger.info("Public reply sent to comment %s", comment_id)
    else:
        logger.error("Failed to reply to comment %s: %s", comment_id, result["error"])

    return result


def send_dm(
    instagram_user_id: str,
    message: str,
    access_token: str,
    ig_account_id: str,
    client: Optional[httpx.Client] = None,
) -> dict[str, Any]:
    """
    Send a private DM to an Instagram user via the Conversations API.

    Graph API:  POST /{ig-account-id}/messages
    Required permission: instagram_manage_messages

    NOTE: The recipient must have previously interacted with the business
    (sent a message or commented) to satisfy Meta's messaging policy.
    """
    url = f"{GRAPH_API_BASE}/{ig_account_id}/messages"
    logger.info(
        "Sending DM to Instagram user %s from account %s (token=%s)",
        instagram_user_id,
        ig_account_id,
        _safe_token(access_token),
    )

    payload = {
        "recipient": {"id": instagram_user_id},
        "message": {"text": message},
        "access_token": access_token,
        "messaging_type": "RESPONSE",
    }

    result = _make_request("POST", url, client=client, json=payload)

    if result["success"]:
        logger.info("DM sent to user %s", instagram_user_id)
    else:
        logger.error("Failed to send DM to user %s: %s", instagram_user_id, result["error"])

    return result


def get_post_details(
    post_id: str,
    access_token: str,
    client: Optional[httpx.Client] = None,
) -> dict[str, Any]:
    """
    Fetch metadata for an Instagram media object.

    Returns thumbnail_url, caption, permalink, media_type, timestamp.
    """
    url = f"{GRAPH_API_BASE}/{post_id}"
    fields = "id,caption,media_type,media_url,thumbnail_url,permalink,timestamp"

    logger.info("Fetching post details for %s (token=%s)", post_id, _safe_token(access_token))

    result = _make_request(
        "GET",
        url,
        client=client,
        params={"fields": fields, "access_token": access_token},
    )

    if result["success"] and result["data"]:
        data = result["data"]
        # VIDEO posts use thumbnail_url; IMAGE posts use media_url as thumbnail
        thumbnail = data.get("thumbnail_url") or data.get("media_url")
        return {
            "success": True,
            "post_id": data.get("id"),
            "caption": data.get("caption", ""),
            "media_type": data.get("media_type", ""),
            "thumbnail_url": thumbnail,
            "permalink": data.get("permalink", ""),
            "timestamp": data.get("timestamp", ""),
            "error": None,
        }

    return {
        "success": False,
        "post_id": post_id,
        "caption": None,
        "media_type": None,
        "thumbnail_url": None,
        "permalink": None,
        "timestamp": None,
        "error": result.get("error"),
    }
