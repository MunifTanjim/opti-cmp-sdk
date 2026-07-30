# Auto-generated - DO NOT EDIT

from __future__ import annotations

from collections.abc import Mapping
from typing import TYPE_CHECKING

from ..._types import AsyncDispatcher, RequestConfig, Response

if TYPE_CHECKING:
    from .. import objects


class ComposeNamespace:
    """`compose` endpoints."""

    def __init__(self, client: AsyncDispatcher) -> None:
        self._client = client

    async def get_compose_content_schema(
        self,
        schema_id: str,
        *,
        headers: Mapping[str, str] | None = None,
        request: RequestConfig | None = None,
    ) -> Response[objects.ComposeContentSchemaResponse]:
        """Get a content schema. Returns 403 if Compose is not enabled for the organization.

        GET /compose/content-schemas/{schema_id}

        Experimental: this endpoint is experimental upstream.
        """
        return await self._client._dispatch(
            namespace="compose",
            operation="get_compose_content_schema",
            params={
                "schema_id": schema_id,
                "headers": headers,
                "request": request,
            },
        )

    async def list_compose_content_schemas(
        self,
        *,
        offset: int | None = None,
        page_size: int | None = None,
        headers: Mapping[str, str] | None = None,
        request: RequestConfig | None = None,
    ) -> Response[objects.ListComposeContentSchemasResponse]:
        """Get all content schemas of the organization. The list is not paginated, so `pagination.next` and `pagination.previous` are always `null`. Returns 403 if Compose is not enabled for the organization.

        GET /compose/content-schemas

        Experimental: this endpoint is experimental upstream.
        """
        return await self._client._dispatch(
            namespace="compose",
            operation="list_compose_content_schemas",
            params={
                "offset": offset,
                "page_size": page_size,
                "headers": headers,
                "request": request,
            },
        )
