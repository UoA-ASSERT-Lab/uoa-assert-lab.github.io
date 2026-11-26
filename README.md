# ASSERT Lab Website

Official website for the **Advanced Software Security, Engineering, and Reliability (ASSERT) Lab** at the National and Kapodistrian University of Athens (NKUA), built with [Hugo](https://gohugo.io/) and the [Blowfish](https://blowfish.page/) theme.

## Running Locally

### 1. Requirements

Make sure you have **Git** and **Hugo (extended edition)** installed.
* If you don't have Hugo installed, follow the [official Hugo installation guide](https://gohugo.io/installation/).

### 2. Clone the Repository (`new-site` branch)
The `main` branch currently serves the temporary *Coming Soon* page. The full Hugo website is located in the `new-site` branch.

To clone the new website directly:

```bash
git clone -b new-site https://github.com/UoA-ASSERT-Lab/uoa-assert-lab.github.io.git
```

If you have already cloned the repository, switch to the `new-site` branch:

```bash
git fetch origin
git checkout new-site
```

### 3. Fetch the theme
```bash
git submodule update --init --recursive
```

### 4. Start the local server
```bash
hugo server
```
The site will be available at http://localhost:1313/

## Content Management Guide 

Most of the lab's dynamic content is managed through YAML files inside the data/ directory (you do not need to edit HTML templates for routine updates).

| What to update                 | File to edit                                              |
| ------------------------------ | --------------------------------------------------------- |
| **News & Announcements**       | `data/news.yaml`                                            |
| **Team Members**               | `data/team.yaml`                                            |
| **Publications**               | `data/publications.yaml`                                    |
| **Software**                   | `data/software.yaml`                                        |
| **Research Area Descriptions** | `content/research/research1.md`, `research2.md`, `research3.md` |
| **Research general page** | `content/research/_index.md`|
| **Courses & Contact**          | `content/courses/`, `content/contact/`                        |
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

2. Assign one or more research_areas (security, engineering, reliability) so the paper automatically appears on the corresponding Research Area pages.

3. Optional fields: `tools` (matching an id in data/software.yaml), `paper_url`, `slides`, `url`, `doi`, `abstract`, `awards`.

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
