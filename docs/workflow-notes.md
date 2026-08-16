# Workflow Notes

This document outlines the correct Git workflow for this project.

## Branch Strategy

- Never commit directly to `main`.
- Always create a feature branch before making changes.
- Use descriptive branch names: `feature/`, `fix/`, `docs/` prefixes.

## Commit Messages

- Write clear, meaningful commit messages.
- Use the format: `type: short description`
- Examples:
  - `feat: add user authentication module`
  - `fix: resolve port mismatch in environment config`
  - `docs: update workflow guidelines`

## Pull Requests

- All changes must go through a Pull Request before merging into `main`.
- PRs must include: what changed, why it changed, and how it was tested.
- At least one reviewer should approve before merging.

## Merge Policy

- Never force push to `main`.
- Resolve merge conflicts locally on your feature branch before merging.
- Delete feature branches after a successful merge.
