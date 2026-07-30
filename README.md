# Optimizely CMP SDK

[![CI](https://github.com/newscred/opti-cmp-sdk/actions/workflows/ci.yml/badge.svg)](https://github.com/newscred/opti-cmp-sdk/actions/workflows/ci.yml)
[![npm](https://img.shields.io/npm/v/@optimizely/cmp-sdk.svg)](https://www.npmjs.com/package/@optimizely/cmp-sdk)
[![PyPI](https://img.shields.io/pypi/v/opti-cmp-sdk.svg)](https://pypi.org/project/opti-cmp-sdk/)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](./LICENSE)

Client SDKs for the [Optimizely CMP](https://www.optimizely.com/products/content-marketing/) (Content Marketing Platform) API.

## Packages

| Language              | Package                                                                    | Docs                    |
| --------------------- | -------------------------------------------------------------------------- | ----------------------- |
| TypeScript/JavaScript | [`@optimizely/cmp-sdk`](https://www.npmjs.com/package/@optimizely/cmp-sdk) | [`js/`](./js/README.md) |
| Python                | [`opti-cmp-sdk`][pypi]                                                     | [`py/`](./py/README.md) |

[pypi]: https://pypi.org/project/opti-cmp-sdk/

Both are generated from the shared, language-neutral artifacts in
[`specification/`](./specification), so they expose the same namespaces,
endpoints and schema type names.

## Documentation

- [CMP API Reference](https://docs.developers.optimizely.com/content-marketing-platform/reference/api-reference)
- [OpenAPI Specification](https://developers.welcomesoftware.com/openapi/openapi.yaml)

## Contributing

Contributions are welcome! See [CONTRIBUTING.md](./CONTRIBUTING.md) for
development setup, the code-generation workflow, and guidelines.

## License

Licensed under the MIT License. Check the [LICENSE](./LICENSE) file for details.
