# Auto-generated - DO NOT EDIT

from __future__ import annotations

from collections.abc import Mapping
from typing import TYPE_CHECKING

from ..._types import AsyncDispatcher, RequestConfig, Response

if TYPE_CHECKING:
    from .. import objects


class UserNamespace:
    """`user` endpoints."""

    def __init__(self, client: AsyncDispatcher) -> None:
        self._client = client

    async def find_user_by_email(
        self,
        email: str,
        *,
        headers: Mapping[str, str] | None = None,
        request: RequestConfig | None = None,
    ) -> Response[None]:
        """Find a user by email address

        GET /users
        """
        return await self._client._dispatch(
            namespace="user",
            operation="find_user_by_email",
            params={
                "email": email,
                "headers": headers,
                "request": request,
            },
        )

    async def get_user(
        self,
        id: str,
        *,
        headers: Mapping[str, str] | None = None,
        request: RequestConfig | None = None,
    ) -> Response[objects.UserResponse]:
        """Get a user

        GET /users/{id}
        """
        return await self._client._dispatch(
            namespace="user",
            operation="get_user",
            params={
                "id": id,
                "headers": headers,
                "request": request,
            },
        )

    async def list_users(
        self,
        *,
        offset: int | None = None,
        page_size: int | None = None,
        headers: Mapping[str, str] | None = None,
        request: RequestConfig | None = None,
    ) -> Response[objects.UserListResponse]:
        """Get list of users.

        GET /userlist

        Args:
            offset: Starting index of results (zero indexed)
            page_size: Number of results to return per page
        """
        return await self._client._dispatch(
            namespace="user",
            operation="list_users",
            params={
                "offset": offset,
                "page_size": page_size,
                "headers": headers,
                "request": request,
            },
        )
