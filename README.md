# Modern Toolbox

Modern Toolbox is a SharePoint Framework (SPFx) solution that delivers a collection of productivity-focused web parts. The project demonstrates a component-driven architecture with reusable hooks and services for working with SharePoint data.

## Prerequisites

- Node.js 18.x (LTS)
- npm 8+
- Gulp CLI (`npm install --global gulp-cli`) if you plan to run the classic SPFx gulp tasks locally

## Getting Started

1. Install dependencies:

    ```sh
    npm install
    ```

2. Configure environment variables. Update the files under `config/env` with values that match your tenant or create new ones that follow the `.env.<environment>` naming convention.

    The build system loads `config/env/.env.<NODE_MODE>` based on the value you pass through the `NODE_MODE` environment variable (for example `local`, `dev`, or `prod`).

3. Start the local workbench:

    ```sh
    npm run serve
    ```

    Once the bundle finishes, open `https://<your-tenant-domain>/_layouts/workbench.aspx` and add the desired web part.

## Available Scripts

- `npm run serve` – compile and serve the solution against the SharePoint workbench
- `npm run build:dev` – bundle and package the solution using the development configuration
- `npm run build:prod` – bundle and package the production artifact
- `npm run clean` – remove previous build output
- `npm test` – execute the default SPFx test task

> The build commands accept additional SPFx packaging flags (for example `npm run build:prod -- --minor`).

## Project Structure

```
src/
├── index.ts
├── webparts/
│   ├── admin/
│   ├── followUp/
│   └── myToolbox/
└── common/
     ├── assets/
     ├── components/
     ├── context/
     ├── hooks/
     ├── schemas/
     ├── services/
     ├── styles/
     ├── types/
     └── constants.ts
```

Web parts live under `src/webparts/<name>` and render React components that reside inside the same folder. Shared UI, data hooks, and service abstractions live under `src/common`, which helps keep each web part focused on composition instead of wiring.

## Environment Configuration

Key SharePoint URLs, taxonomy identifiers, and storage locations are driven through environment variables. The `config/env` directory contains placeholder `.env.<environment>` files—update the values or create new files that match your deployment model. Never commit tenant-specific secrets to source control.

| Variable | Description |
| --- | --- |
| `TENANT` | Base URL of the SharePoint tenant used by the solution |
| `COMPANIES_TERM_STORE_ID` | Term store ID for lookups performed by the taxonomy picker |
| additional optional variables | See `src/common/constants.ts` for the full list |

## Building Production Packages

To generate a deployable `.sppkg` package run:

```sh
npm run build:prod
```

The package is emitted to `sharepoint/solution/modern-toolbox.sppkg` by default. Upload the package to your tenant’s App Catalog to make the web parts available across sites.

## Contributing

Issues and pull requests are welcome. Please open an issue describing the bug or proposed enhancement before submitting substantial changes.

## License

This project is distributed under the MIT License. See `LICENSE` for details.