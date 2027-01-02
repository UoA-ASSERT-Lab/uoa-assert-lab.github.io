# ASSERT Lab Website

Official website for the **Advanced Software Security, Engineering, and Reliability Laboratory (ASSERT Lab)** at the National and Kapodistrian University of Athens (NKUA), built with [Hugo](https://gohugo.io/) and the [Blowfish](https://blowfish.page/) theme.

## Running Locally

### 1. Requirements

Make sure you have **Git** and **Hugo (extended edition)** installed.
* If you don't have Hugo installed, follow the [official Hugo installation guide](https://gohugo.io/installation/).

### 2. Clone the repository (with the theme)
The Blowfish theme is a git submodule, so clone with `--recurse-submodules`:

```bash
git clone --recurse-submodules https://github.com/UoA-ASSERT-Lab/uoa-assert-lab.github.io.git
```

If you have already cloned the repository without it, fetch the theme with:

```bash
git submodule update --init --recursive
```

### 3. Start the local server
```bash
hugo server --renderToMemory
```
The site will be available at http://localhost:1313/ and reloads as you edit files.

`--renderToMemory` keeps the preview in memory. Plain `hugo` or `hugo server` writes the site into `public/`, which is build output: it is ignored by git and should not be committed.

## Deployment

The site is live at **https://assert.ba.uoa.gr/**, hosted on GitHub Pages.

* Every push to the `main` branch triggers the **Deploy Hugo site to Pages** workflow (`.github/workflows/hugo.yml`), which builds the site with Hugo and publishes it. It takes about a minute; progress is shown in the repository's **Actions** tab.
* The workflow can also be started by hand from the Actions tab (**Run workflow**).
* The custom domain comes from `static/CNAME`; do not delete that file.
* The previous *Coming Soon* page is kept in the `coming-soon` branch.

### Workflow: `new-site` first, then `main`

**Do not commit directly to `main`**: anything pushed there goes live right away. All changes go to the `new-site` branch first, and `main` is only updated when they are ready to publish.

1. Work on `new-site` and preview locally with `hugo server --renderToMemory`:
   ```bash
   git checkout new-site
   git pull origin new-site
   ```
2. Commit and push your changes to `new-site` (this does **not** deploy):
   ```bash
   git push origin new-site
   ```
3. When ready to go live, fast-forward `main` to `new-site` and push:
   ```bash
   git checkout main
   git pull origin main
   git merge --ff-only new-site
   git push origin main
   git checkout new-site
   ```
   If `git merge --ff-only` fails, someone committed to `main` directly: merge `main` into `new-site` first (`git checkout new-site && git merge main`), check the result, then repeat step 3.
4. Check the **Actions** tab, then the live site.

## Content Management Guide 

Most of the lab's dynamic content is managed through YAML files inside the data/ directory (you do not need to edit HTML templates for routine updates).

| What to update                 | File to edit                                              |
| ------------------------------ | --------------------------------------------------------- |
| **News & Announcements**       | `data/news.yaml`                                            |
| **Team Members**               | `data/team.yaml`                                            |
| **Publications**               | `data/publications.yaml`                                    |
| **Software**                   | `data/software.yaml`                                        |
| **Research Area Descriptions** | `content/research/research1.md` … `research4.md` |
| **Research general page** | `content/research/_index.md`|
| **Courses & Contact**          | `content/courses.md`, `content/contact.md`                    |
| **Home Page**                  | `content/_index.md`                                        |
| **Custom Styling**             | `assets/css/custom.css`                                     |

## Directory Structure

* `content/` — Markdown pages (Research Areas, Courses, Contact, and section `_index.md` files).
* `data/` — YAML data files for dynamic content (`news.yaml`, `team.yaml`, `publications.yaml`, `software.yaml`).
* `static/` — Static files served as-is (e.g., team member photos, local paper PDFs, lab logos).
* `assets/` — Files processed by Hugo Pipes (mainly `assets/css/custom.css`).
* `layouts/` — Custom Hugo HTML templates and shortcodes (edit only for structural/design changes).
* `config/` — Hugo and Blowfish theme configuration files.
  
  
## Common Tasks 

### Adding a new publication 
1. Open `data/publications.yaml` and add a new entry under papers.

2. Assign one or more `research_areas` (`security`, `reliability`, `blockchain`, `ai`) so the paper automatically appears on the corresponding Research Area pages.

3. Optional fields: `venue_short`, `month`, `to_appear`, `tools` (matching an id in data/software.yaml), `paper_url`, `slides`, `url`, `doi`, `abstract`, `awards`.

### Adding a new team member
1. Open `data/team.yaml` and add a new entry under `people`.
2. Fill in the required fields: `id`, `name`, and `group`.
3. Optional fields: `photo`, `website`, `blurb`, `links`, and `home: true` (with `home_role`) to display the member on the homepage.
4. Place the member's photo in `static/profile_pictures/` 

### Moving a team member to alumni 
1. Open `data/team.yaml` and locate the member under people.

2. Change group to Alumni.

3. Add an alumni_note (e.g., "(Sc.B., 2020-2024, next: University of Cambridge)").

### Adding a software tool
1. Open `data/software.yaml` and add an entry under tools with `id`, `name`, `url`, and `description`.

2. Reference its id under tools: in any related entry in `data/publications.yaml` to display a Software link on the Publications page.
