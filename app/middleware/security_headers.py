"""
Evolex eSign — Security Headers Middleware.

Adds OWASP-recommended security headers to every HTTP response to mitigate
common web vulnerabilities such as XSS, clickjacking, and MIME-sniffing.
"""

from __future__ import annotations

from starlette.middleware.base import BaseHTTPMiddleware, RequestResponseEndpoint
from starlette.requests import Request
from starlette.responses import Response


# ---------------------------------------------------------------------------
# Default OWASP security headers
# ---------------------------------------------------------------------------
_SECURITY_HEADERS: dict[str, str] = {
    "X-Content-Type-Options": "nosniff",
    "X-Frame-Options": "DENY",
    "X-XSS-Protection": "1; mode=block",
    "Strict-Transport-Security": "max-age=31536000; includeSubDomains",
    "Content-Security-Policy": "default-src 'self'",
    "Referrer-Policy": "strict-origin-when-cross-origin",
    "Permissions-Policy": "camera=(), microphone=(), geolocation=()",
}


class SecurityHeadersMiddleware(BaseHTTPMiddleware):
    """Attach OWASP security headers to every response.

    API responses additionally receive ``Cache-Control: no-store`` to
    prevent sensitive data from being cached by intermediaries.
    """

    async def dispatch(
        self,
        request: Request,
        call_next: RequestResponseEndpoint,
    ) -> Response:
        """Add security headers to the response.

        Args:
            request: The incoming HTTP request.
            call_next: The next middleware or route handler.

        Returns:
            The HTTP response with security headers attached.
        """
        response = await call_next(request)

        # Apply standard security headers
        for header, value in _SECURITY_HEADERS.items():
            response.headers[header] = value

        # Prevent caching for API responses
        if request.url.path.startswith("/api"):
            response.headers["Cache-Control"] = "no-store"

        return response
