# Auto-generated - DO NOT EDIT

from __future__ import annotations

from collections.abc import Mapping
from typing import TYPE_CHECKING

from ..._types import AsyncDispatcher, RequestConfig, Response

if TYPE_CHECKING:
    from .. import objects


class TeamNamespace:
    """`team` endpoints."""

    def __init__(self, client: AsyncDispatcher) -> None:
        self._client = client

    async def get_team(
        self,
        id: str,
        *,
        headers: Mapping[str, str] | None = None,
        request: RequestConfig | None = None,
    ) -> Response[objects.TeamWithUsers]:
        """Get a team.

        GET /teams/{id}

        Experimental: this endpoint is experimental upstream.
        """
        return await self._client._dispatch(
            namespace="team",
            operation="get_team",
            params={
                "id": id,
                "headers": headers,
                "request": request,
            },
        )

    async def list_teams(
        self,
        *,
        offset: int | None = None,
        page_size: int | None = None,
        headers: Mapping[str, str] | None = None,
        request: RequestConfig | None = None,
    ) -> Response[objects.ListTeamsResponse]:
        """Get a list of teams.

        GET /teams

        Experimental: this endpoint is experimental upstream.

        Args:
            offset: Starting index of results (zero indexed)
            page_size: Number of results to return per page
        """
        return await self._client._dispatch(
            namespace="team",
            operation="list_teams",
            params={
                "offset": offset,
                "page_size": page_size,
                "headers": headers,
                "request": request,
            },
        )
