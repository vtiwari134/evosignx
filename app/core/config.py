"""
Evolex eSign — Application Configuration (re-export).

The actual Settings class lives in ``app.core.__init__`` so that
``from app.core.config import get_settings, Settings`` works as expected
throughout the codebase.
"""

from app.core import Settings, get_settings

__all__ = ["Settings", "get_settings"]
