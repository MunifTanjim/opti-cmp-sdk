"""Unit tests for the code generators in `scripts/`."""

from __future__ import annotations

import sys
from pathlib import Path
from typing import Any

import pytest

SCRIPTS = Path(__file__).resolve().parents[1] / "scripts"
# The generators import `_spec` as a top-level module, the way they run.
sys.path.insert(0, str(SCRIPTS))

import _spec  # noqa: E402
import generate_endpoints  # noqa: E402

from opti_cmp import objects, schema  # noqa: E402


def json_responses(schema: Any) -> dict[str, Any]:
    return {"200": {"content": {"application/json": {"schema": schema}}}}


class TestJsonResponseSchema:
    def test_an_empty_schema_is_a_schema(self) -> None:
        """`{}` means "any JSON", so the endpoint still has a response type."""
        assert _spec.json_response_schema(json_responses({})) == {}

    def test_no_json_content_is_no_schema(self) -> None:
        assert _spec.json_response_schema({"204": {}}) is None

    def test_empty_response_schemas_are_exported(self) -> None:
        """The JS SDK exports these two names, so this SDK does too."""
        for name in (
            "AcknowledgeSCContentPreviewResponse",
            "CompleteSCContentPreviewResponse",
        ):
            assert name in schema.__all__
            assert name in objects.__all__


PAGE_SIZE_COMPONENTS = {
    "page_size": {"in": "query", "name": "page_size", "schema": {"type": "integer"}}
}


class TestBuildParams:
    def test_resolves_a_parameter_ref(self) -> None:
        params = generate_endpoints.build_params(
            None,
            [{"$ref": "#/components/parameters/page_size"}],
            set(),
            PAGE_SIZE_COMPONENTS,
        )
        assert [(param.name, param.type) for param in params] == [("page_size", "int")]

    def test_fails_on_an_unresolvable_ref(self) -> None:
        with pytest.raises(SystemExit, match="Cannot resolve"):
            generate_endpoints.build_params(
                None, [{"$ref": "#/components/parameters/missing"}], set(), {}
            )

    @pytest.mark.parametrize("name", sorted(_spec.RESERVED_WIRE_NAMES))
    def test_fails_on_a_reserved_wire_name(self, name: str) -> None:
        with pytest.raises(SystemExit, match="collides"):
            generate_endpoints.build_params(
                None, [{"in": "query", "name": name}], set(), {}
            )

    def test_reserved_wire_names_match_the_dispatcher(self) -> None:
        from opti_cmp._endpoint import _RESERVED

        assert _spec.RESERVED_WIRE_NAMES == _RESERVED


def test_removes_the_module_of_a_dropped_namespace(
    tmp_path: Path, monkeypatch: pytest.MonkeyPatch
) -> None:
    known = generate_endpoints.known_schema_names()
    monkeypatch.setattr(generate_endpoints, "GENERATED_DIR", tmp_path)
    monkeypatch.setattr(generate_endpoints, "known_schema_names", lambda: known)
    for flavor in ("sync", "aio"):
        (tmp_path / flavor).mkdir()
        (tmp_path / flavor / "dropped.py").write_text("")

    generate_endpoints.main()

    for flavor in ("sync", "aio"):
        assert not (tmp_path / flavor / "dropped.py").exists()
        assert (tmp_path / flavor / "campaign.py").exists()
