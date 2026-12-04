+++
title = "Systems Reliability"
draft = false
research_area = "reliability"
+++

Every program relies on other systems: compilers that translate it, build systems that assemble it, infrastructure as code (IaC) that deploys it, and libraries such as object-relational mappers (ORMs) that connect it to its data. When these fail, the failure spreads to everything built on top of them. Our research in Systems Reliability develops automated testing and analysis techniques that find faults across this wide range of systems before users do.

## Key Research Directions

* **Testing compilers and type checkers:** Generating well-typed and ill-typed programs to uncover typing bugs in the compilers of Java, Kotlin, Groovy, Scala, and other languages ([Hephaestus](https://github.com/hephaestus-compiler-project/hephaestus)).
* **Testing language implementations and libraries:** Differential and mutation-based testing of ORM systems and smart contract compilers.
* **Infrastructure as code (IaC):** Studying faults in tools such as Ansible and Puppet, and building analyses that detect missing dependencies, ordering problems, and operating system compatibility issues.
* **Build reliability:** Detecting faults in build specifications by modelling how builds read and write files.
* **API misuse and automated program repair:** Detecting API misuses through exception propagation and search-based testing, and assessing whether automatically generated patches actually fix bugs or merely overfit to the tests.

<!-- Related papers are automatically populated from data/publications.yaml based on the research_area field above -->
