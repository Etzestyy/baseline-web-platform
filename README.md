# Baseline Web Platform Monorepo

## Overview
A unified platform for web feature support, developer tools, and integrations. Provides a single source of truth for Baseline web features, browser support, and developer APIs.

## Technology Stack
- **Frontend:** React, Redux Toolkit, React Router, Tailwind CSS, Chart.js/D3.js, socket.io-client
- **Backend:** Node.js, Express.js, TypeScript, PostgreSQL, Knex.js, express-rate-limit, jsonwebtoken, bcrypt, socket.io, Redis
- **DevOps:** Docker, Docker Compose, GitHub Actions, AWS/GCP, Kubernetes, Nginx, Prometheus/Grafana, Sentry/Bugsnag, Lighthouse CI, dotenv
- **Data & Tools:** Web Platform Dashboard API, web-features npm package, Postman/Insomnia, Algolia/Elasticsearch, Strapi/Sanity, standard-version

## Folder Structure
```
baseline-web-platform/
	backend/         # Node.js/Express backend
	frontend/        # React frontend
	vscode-extension/# VS Code extension
```

## Getting Started
### Prerequisites
- Node.js >= 18
- PostgreSQL >= 14

### Setup
```bash
# Install dependencies for backend and frontend
cd baseline-web-platform/backend && npm install
cd ../frontend && npm install
```

### Running Locally
#### Backend
```bash
cd baseline-web-platform/backend
npm start
```
#### Frontend
```bash
cd baseline-web-platform/frontend
npm start
```

## API Documentation
| Endpoint                | Method | Description                                      |
|------------------------|--------|--------------------------------------------------|
| `/api/features`        | GET    | List features, supports filters                  |
| `/api/features/:id`    | GET    | Get feature details and support history          |
| `/api/lint`            | POST   | Linter integration, returns Baseline status      |

### Example: Linter API
```http
POST /api/lint
Content-Type: application/json
{
	"code": "async function foo() { fetch('/api'); }"
}
```
Response:
```json
[
	{ "feature": "async", "type": "js", "status": "widely available", "status_date": "2023-01-01" },
	{ "feature": "fetch", "type": "js", "status": "newly available", "status_date": "2024-05-01" }
]
```

## Running the VS Code Extension
- Open `vscode-extension/` in VS Code
- Run `npm install`
- Press F5 to launch the extension in a new Extension Development Host

## Contributing
See `CONTRIBUTING.md` for guidelines.

## License
MIT

## Open Source & Community

- Licensed under the MIT License (see LICENSE)
- See CONTRIBUTING.md for guidelines
- Report bugs and request features via GitHub Issues
- Join the public roadmap and discussions

- [Remote caching](https://nx.dev/ci/features/remote-cache?utm_source=nx_project&utm_medium=readme&utm_campaign=nx_projects)
- [Task distribution across multiple machines](https://nx.dev/ci/features/distribute-task-execution?utm_source=nx_project&utm_medium=readme&utm_campaign=nx_projects)
- [Automated e2e test splitting](https://nx.dev/ci/features/split-e2e-tasks?utm_source=nx_project&utm_medium=readme&utm_campaign=nx_projects)
- [Task flakiness detection and rerunning](https://nx.dev/ci/features/flaky-tasks?utm_source=nx_project&utm_medium=readme&utm_campaign=nx_projects)

### Step 2

Use the following command to configure a CI workflow for your workspace:

```sh
npx nx g ci-workflow
```

[Learn more about Nx on CI](https://nx.dev/ci/intro/ci-with-nx#ready-get-started-with-your-provider?utm_source=nx_project&utm_medium=readme&utm_campaign=nx_projects)

## Install Nx Console

Nx Console is an editor extension that enriches your developer experience. It lets you run tasks, generate code, and improves code autocompletion in your IDE. It is available for VSCode and IntelliJ.

[Install Nx Console &raquo;](https://nx.dev/getting-started/editor-setup?utm_source=nx_project&utm_medium=readme&utm_campaign=nx_projects)

## Useful links

Learn more:

- [Learn more about this workspace setup](https://nx.dev/getting-started/intro#learn-nx?utm_source=nx_project&amp;utm_medium=readme&amp;utm_campaign=nx_projects)
- [Learn about Nx on CI](https://nx.dev/ci/intro/ci-with-nx?utm_source=nx_project&utm_medium=readme&utm_campaign=nx_projects)
- [Releasing Packages with Nx release](https://nx.dev/features/manage-releases?utm_source=nx_project&utm_medium=readme&utm_campaign=nx_projects)
- [What are Nx plugins?](https://nx.dev/concepts/nx-plugins?utm_source=nx_project&utm_medium=readme&utm_campaign=nx_projects)

And join the Nx community:
- [Discord](https://go.nx.dev/community)
- [Follow us on X](https://twitter.com/nxdevtools) or [LinkedIn](https://www.linkedin.com/company/nrwl)
- [Our Youtube channel](https://www.youtube.com/@nxdevtools)
- [Our blog](https://nx.dev/blog?utm_source=nx_project&utm_medium=readme&utm_campaign=nx_projects)

## Public Roadmap

We use a GitHub Project Board to transparently communicate upcoming features, bug fixes, and long-term goals to the community.

- [Baseline Web Platform Roadmap](https://github.com/your-org/baseline-web-platform/projects/1)

### Roadmap Columns
- **To Do**: Planned features and improvements
- **In Progress**: Actively being developed
- **Done**: Recently completed

#### Example Cards
- AI-powered feature recommendations
- CLI tool enhancements
- Mobile-first redesign
- Internationalization (i18n)

Contribute ideas or feedback via issues or the feedback form on the dashboard.
