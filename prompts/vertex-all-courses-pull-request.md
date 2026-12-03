# Publish All Courses

- Commit the approved All Courses page and the existing course-detail files it links to, including the related course-card and lesson navigation changes. Include the All Courses and course-detail implementation prompts; leave unrelated files and prompts unstaged.
- Inspected the working tree, branch history, navigation diff, and GitHub pull requests using the One skill. The current `vertex-search-and-seed` branch already has PR #2. Create `vertex-all-courses` from its current tip and open a separate, stacked PR targeting `vertex-search-and-seed`. Do not modify PR #2 or push to `main`.
- Check the staged file list and run `git diff --cached --check`. The app has already passed lint, type check, production build, Sanity tests and live catalog verification. Do not stage credentials or environment files.
- Push without force and confirm GitHub reports the new PR open. Reviewers can start the app, visit `/courses`, open a seeded course, and use its breadcrumb to return.
