+++
title = "Systems Reliability"
draft = false
description = "Automated testing and analysis techniques that find faults in compilers, build systems, ORMs, and infrastructure as code before users do."
research_area = "reliability"
+++

Every program relies on other systems: compilers that translate it, build systems that assemble it, infrastructure as code (IaC) that deploys it, and libraries such as object-relational mappers (ORMs) that connect it to its data. When these fail, the failure spreads to everything built on top of them. Our research in Systems Reliability develops automated testing and analysis techniques that find faults across this wide range of systems before users do.

## Key Research Directions

* **Testing compilers and language implementations:** Automatically generating programs that expose bugs in compilers, type checkers, and language runtimes.
* **Testing data-centric systems:** Finding bugs in the systems that connect applications to their data, such as object-relational mappers.
* **Infrastructure and build reliability:** Detecting faults in the code that builds, configures, and deploys software, such as build scripts and infrastructure as code.
* **API misuse and program repair:** Detecting incorrect uses of library APIs and assessing the quality of automatically generated fixes.

<!-- Related papers are automatically populated from data/publications.yaml based on the research_area field above -->
