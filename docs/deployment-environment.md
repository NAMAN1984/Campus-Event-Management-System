# Deployment Environment

The server reads its listening port from the `PORT` environment variable and defaults to 3000.

Example:
```bash
PORT=4000 npm start
```

The current application writes to a JSON file inside the repository. A hosted environment must provide a writable persistent location or replace this storage layer with a database. Do not assume ephemeral hosting filesystems retain data across restarts.

Set production secrets through the hosting provider's secret manager. The prototype currently has no authentication secret configuration.
