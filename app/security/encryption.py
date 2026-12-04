"""
Evolex eSign — Field-Level Encryption.

Provides AES-based symmetric encryption for sensitive database fields
using ``cryptography.fernet.Fernet`` with a key derived from the
application's ``encryption_key`` via PBKDF2-HMAC-SHA256.
"""

from __future__ import annotations

import base64
import hashlib
import functools

from cryptography.fernet import Fernet, InvalidToken
from cryptography.hazmat.primitives.kdf.pbkdf2 import PBKDF2HMAC
from cryptography.hazmat.primitives import hashes

from app.core.config import get_settings
from app.core.exceptions import EncryptionException
from app.core.logging import get_logger

logger = get_logger(__name__)

# Static salt — in a real deployment this should be stored separately
_KDF_SALT = b"evolex-esign-field-encryption-v1"


class FieldEncryptor:
    """Encrypts and decrypts string values using Fernet (AES-128-CBC + HMAC).

    The Fernet key is derived deterministically from the application's
    ``encryption_key`` setting using PBKDF2-HMAC-SHA256 so that any
    arbitrary-length passphrase can be used.
    """

    def __init__(self, encryption_key: str) -> None:
        """Initialise the encryptor by deriving a Fernet key.

        Args:
            encryption_key: The raw key/passphrase from settings.
        """
        derived_key = self._derive_key(encryption_key)
        self._fernet = Fernet(derived_key)

    @staticmethod
    def _derive_key(passphrase: str) -> bytes:
        """Derive a 32-byte URL-safe base64-encoded key from *passphrase*.

        Uses PBKDF2 with a fixed salt and 480 000 iterations.
        """
        kdf = PBKDF2HMAC(
            algorithm=hashes.SHA256(),
            length=32,
            salt=_KDF_SALT,
            iterations=480_000,
        )
        raw = kdf.derive(passphrase.encode("utf-8"))
        return base64.urlsafe_b64encode(raw)

    def encrypt(self, plaintext: str) -> str:
        """Encrypt a plaintext string.

        Args:
            plaintext: The value to encrypt.

        Returns:
            Base64-encoded ciphertext string.

        Raises:
            EncryptionException: If encryption fails.
        """
        try:
            token = self._fernet.encrypt(plaintext.encode("utf-8"))
            return token.decode("utf-8")
        except Exception as exc:
            logger.error("field_encryption_failed", error=str(exc))
            raise EncryptionException(
                message="Failed to encrypt value.",
            ) from exc

    def decrypt(self, ciphertext: str) -> str:
        """Decrypt a previously encrypted value.

        Args:
            ciphertext: The base64-encoded ciphertext.

        Returns:
            Original plaintext string.

        Raises:
            EncryptionException: If decryption fails (e.g. wrong key,
                tampered data, or invalid token).
        """
        try:
            plaintext_bytes = self._fernet.decrypt(ciphertext.encode("utf-8"))
            return plaintext_bytes.decode("utf-8")
        except InvalidToken as exc:
            logger.error("field_decryption_invalid_token", error=str(exc))
            raise EncryptionException(
                message="Failed to decrypt value — invalid token or key.",
            ) from exc
        except Exception as exc:
            logger.error("field_decryption_failed", error=str(exc))
            raise EncryptionException(
                message="Failed to decrypt value.",
            ) from exc


@functools.lru_cache(maxsize=1)
def get_encryptor() -> FieldEncryptor:
    """Return a cached singleton ``FieldEncryptor``.

    The encryptor is created once using the ``encryption_key`` from
    application settings and reused for the lifetime of the process.
    """
    settings = get_settings()
    return FieldEncryptor(encryption_key=settings.encryption_key)
