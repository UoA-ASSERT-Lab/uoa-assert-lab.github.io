+++
title = "Software Security"
draft = false
research_area = "security"
+++

Modern software is assembled from third-party packages and written in several languages at once, and both create room for attackers. Our research in Software Security develops program analyses that see across these boundaries, and uses them to find vulnerabilities, remove unnecessary code, and harden software supply chains.

## Key Research Directions

* **Call graphs and program analysis:** Building practical static analyses for dynamic languages, such as call graph construction for Python ([PyCG](https://github.com/vitsalis/PyCG)).
* **Cross-language analysis:** Following code across language boundaries, from Python into native extensions ([PyXray](https://github.com/grgalex/pyxray)) and from JavaScript into the native bridges of V8 embedders such as Node.js.
* **Software supply chains:** Measuring and removing software bloat in package ecosystems, and studying how vulnerabilities in third-party code reach applications.
* **Vulnerability data:** Collecting datasets of real vulnerabilities and their fixes across languages to support research on detection and repair.

<!-- Related papers are automatically populated from data/publications.yaml based on the research_area field above -->
