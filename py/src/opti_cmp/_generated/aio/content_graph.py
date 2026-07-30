# Auto-generated - DO NOT EDIT

from __future__ import annotations

from collections.abc import Mapping
from typing import TYPE_CHECKING, Literal

from ..._types import AsyncDispatcher, RequestConfig, Response

if TYPE_CHECKING:
    from .. import objects, schema


class ContentGraphNamespace:
    """`contentGraph` endpoints."""

    def __init__(self, client: AsyncDispatcher) -> None:
        self._client = client

    async def list_content_graphs(
        self,
        type: Literal["dam", "sc"],
        *,
        offset: int | None = None,
        page_size: int | None = None,
        headers: Mapping[str, str] | None = None,
        request: RequestConfig | None = None,
    ) -> Response[objects.ContentGraphListResponse]:
        """Get the list of content graph instances provisioned for the organization. Use this to discover the `instance_id` of the instance to query, before running a query against it.

        GET /content-graphs

        Experimental: this endpoint is experimental upstream.

        Args:
            type: Type of the content graph instances to return. Use `dam` for instances holding library assets and `sc` for instances holding structured contents.
            offset: Starting index of results (zero indexed)
            page_size: Number of results to return per page
        """
        return await self._client._dispatch(
            namespace="content_graph",
            operation="list_content_graphs",
            params={
                "type": type,
                "offset": offset,
                "page_size": page_size,
                "headers": headers,
                "request": request,
            },
        )

    async def query_content_graph(
        self,
        instance_id: str,
        *,
        body: schema.ContentGraphQueryRequest,
        headers: Mapping[str, str] | None = None,
        request: RequestConfig | None = None,
    ) -> Response[objects.ContentGraphQueryResponse]:
        """Run a GraphQL query against a content graph instance. Get the `instance_id` from `GET /content-graphs`.

        POST /content-graphs/{instance_id}/query

        Experimental: this endpoint is experimental upstream.
        """
        return await self._client._dispatch(
            namespace="content_graph",
            operation="query_content_graph",
            params={
                "instance_id": instance_id,
                "body": body,
                "headers": headers,
                "request": request,
            },
        )
