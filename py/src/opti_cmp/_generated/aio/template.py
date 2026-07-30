# Auto-generated - DO NOT EDIT

from __future__ import annotations

from collections.abc import Mapping
from typing import TYPE_CHECKING, Literal

from ..._types import AsyncDispatcher, RequestConfig, Response

if TYPE_CHECKING:
    from .. import objects


class TemplateNamespace:
    """`template` endpoints."""

    def __init__(self, client: AsyncDispatcher) -> None:
        self._client = client

    async def get_template(
        self,
        template_id: str,
        *,
        headers: Mapping[str, str] | None = None,
        request: RequestConfig | None = None,
    ) -> Response[objects.TemplateResponse | objects.TemplateV2Response]:
        """Get a template by ID.

        GET /templates/{template_id}

        Experimental: this endpoint is experimental upstream.
        """
        return await self._client._dispatch(
            namespace="template",
            operation="get_template",
            params={
                "template_id": template_id,
                "headers": headers,
                "request": request,
            },
        )

    async def list_templates(
        self,
        *,
        search: str | None = None,
        applicable_to: Literal["work_request", "task_brief", "campaign_brief"]
        | None = None,
        include_inactive: bool | None = None,
        version: list[Literal[1, 2]] | None = None,
        offset: int | None = None,
        page_size: int | None = None,
        headers: Mapping[str, str] | None = None,
        request: RequestConfig | None = None,
    ) -> Response[objects.TemplateListResponse]:
        """Get a list of templates.

        GET /templates

        Experimental: this endpoint is experimental upstream.

        Args:
            version: Form version to list. `1` is a classic form and `2` is a Form Builder form. Without it, both versions are returned. Send `version=1` to list only classic forms.
            offset: Starting index of results (zero indexed)
            page_size: Number of results to return per page
        """
        return await self._client._dispatch(
            namespace="template",
            operation="list_templates",
            params={
                "search": search,
                "applicable_to": applicable_to,
                "include_inactive": include_inactive,
                "version": version,
                "offset": offset,
                "page_size": page_size,
                "headers": headers,
                "request": request,
            },
        )
