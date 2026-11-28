# Personal Technical & Professional Context

## AI Context File --- Career, Skills, Projects, Tools, and Working Preferences

> **Purpose:** This document is a reusable context profile that can be
> supplied to an AI assistant, coding agent, career coach, technical
> recruiter, or documentation tool. It summarizes the user's
> demonstrated technical experience, projects, domain knowledge,
> learning areas, and working preferences from conversations through
> **November 2026**.
>
> **Accuracy rule:** Treat this as a working profile, not a verified CV.
> Distinguish hands-on experience from troubleshooting exposure,
> learning, exploration, and planned work. Do not inflate proficiency or
> claim that planned work was completed.

------------------------------------------------------------------------

# 1. Professional Snapshot

The user works in a QA / software testing context at or around **Unbox
Robotics**, with significant exposure to warehouse automation, robotics
workflows, API testing, test automation, backend integrations, Linux,
deployment troubleshooting, and infrastructure.

A fair current professional positioning is:

**QA Automation Engineer with API, backend integration, infrastructure
troubleshooting, and warehouse robotics domain experience.**

Potential career directions: - QA Automation Engineer - API Automation
Engineer - SDET (Software Development Engineer in Test) - Robotics QA
Engineer - QA Infrastructure / Automation Infrastructure Engineer

The strongest demonstrated areas are: 1. API testing and backend
workflow validation. 2. Functional, integration, regression, and
end-to-end testing. 3. Automation suite development, maintenance, and
improvement. 4. Unbox warehouse automation domain knowledge. 5. Linux,
Docker, Git/GitLab, and deployment troubleshooting. 6. Structured
technical investigation and documentation.

Do not automatically describe the user as a senior engineer, advanced
developer, DevOps engineer, or expert in every technology listed below.
Use the evidence and proficiency distinctions in this document.

------------------------------------------------------------------------

# 2. Technical Skills Inventory

## 2.1 QA, Testing, and Automation

### Demonstrated skills

-   API testing and REST API validation.
-   Manual / functional testing.
-   Regression testing.
-   Integration testing.
-   End-to-end workflow testing.
-   Test case design and test scenario creation.
-   Positive and negative testing.
-   Boundary and edge-case testing.
-   Test data generation.
-   Request and response validation.
-   API header, body, authentication, and status-code validation.
-   Test assertions and expected-versus-actual comparison.
-   State-transition and workflow validation.
-   Test coverage tracking.
-   Automation suite maintenance and cleanup.
-   Folder and repository structure improvements.
-   Test documentation and onboarding documentation planning.
-   Defect investigation and reproducibility.

### Automation tools and frameworks

-   **Java + Selenium:** Prior hands-on automation context. Do not
    assume advanced Java proficiency.
-   **Playwright:** Explored as an automation direction and migration
    path from Java + Selenium; user has discussed and worked on
    Playwright automation. Historical self-rating on 2026-10-05 was 3/5.
-   **Postman:** Repeated hands-on API request creation and execution.
-   **Postman CLI:** Installed Postman CLI v1.69.0 on Linux.
-   **cURL:** Used for direct HTTP requests and API debugging.

### Important testing patterns

-   Validate business behavior, not just HTTP status codes.
-   Verify headers separately from request bodies.
-   Check state transitions and downstream effects.
-   Generate unique test data for repeatable test execution.
-   Cover invalid inputs, missing configuration, duplicate parcels, full
    bins, and reset conditions.
-   Track customer- and release-specific coverage.

## 2.2 Programming, Scripting, and Data Formats

  -----------------------------------------------------------------------
  Technology                          Evidence-based classification
  ----------------------------------- -----------------------------------
  Java                                Practical exposure through Java +
                                      Selenium automation

  JavaScript                          Working exposure through automation
                                      discussions and JavaScript-based
                                      project/server code

  TypeScript                          Exposure through Playwright
                                      discussions; depth not established

  Python                              Script/configuration
                                      troubleshooting exposure, including
                                      Python service utilities

  Bash / Shell                        Practical CLI use for Linux, SSH,
                                      deployment, Docker, and system
                                      troubleshooting

  SQL                                 Practical query and data
                                      investigation exposure

  JSON                                Extensive practical use in API
                                      payloads, responses, and
                                      configuration

  YAML                                Practical exposure in application
                                      configuration, Docker Compose, and
                                      Ansible-related work

  HTML / CSS                          Exposure through internal portal
                                      and website work
  -----------------------------------------------------------------------

Do not claim advanced software development proficiency without further
evidence.

## 2.3 APIs, Backend, and Integration

-   REST API testing.
-   HTTP methods and status codes.
-   Request headers and request bodies.
-   JSON payload creation and comparison.
-   API authentication and token configuration.
-   OAuth access-token / refresh-token concepts.
-   Webhook investigation.
-   Integration testing across services.
-   API error investigation, including 401, 422, and 502 responses.
-   MQTT topic exposure for robot-related communication.
-   AMQP / RabbitMQ integration exposure.

### API endpoints and workflows discussed

-   `POST /ecs/v3/update-bin-status`
-   `POST /ecs/v1/update_parcel_status`
-   `POST /ecs/v1/discard_parcel`
-   `/sort-service/v1/generate_access_token`
-   `/sort-service/v1/get-local-config`
-   CBS `/shipment_information` webhook

The list is contextual, not a claim that every endpoint was
independently implemented.

## 2.4 Databases and Data

-   PostgreSQL query and configuration investigation exposure.
-   SQL filtering and searching.
-   DBeaver.
-   MySQL container configuration exposure.
-   Database-backed application configuration investigation.
-   JSON/schema and configuration data validation.
-   Searching `cms.ui_schema` for configuration keys.
-   Investigating missing configuration values such as `sku_data_pull`.

Do not claim advanced database administration or advanced PL/SQL
proficiency.

## 2.5 Linux, Operating Systems, and Networking

### Demonstrated exposure

-   Ubuntu Linux.
-   Linux command-line operations.
-   SSH into remote machines.
-   File ownership and permissions (`chown`, `chmod` context).
-   Environment variables.
-   Process/service and log troubleshooting.
-   Cron-job investigation.
-   Port and connectivity troubleshooting.
-   IP addressing and subnet concepts.
-   Default gateways and routing tables.
-   Static IP configuration learning.
-   WireGuard VPN interface and route inspection.
-   Server-to-server and laptop-to-server connectivity investigation.

### Networking learning context

The user has actively learned and troubleshot: - Private IP addresses. -
CIDR and subnet masks. - Default gateways. - Static vs dynamic IPs. -
Routing. - VPN interfaces. - TCP ports and connectivity. - Host
reachability and ping. - How a physical laptop acting as a server can
communicate with other systems.

### WireGuard details discussed

A WireGuard interface was brought up on a laptop with: - Interface
`wg0`. - IPv4 address `10.66.66.203/32`. - Routes including
`192.168.20.0/24`, `192.168.2.0/24`, and `192.168.10.0/23`. - Wi-Fi
default gateway previously discussed as `192.168.1.1`. - Connectivity
between the user's physical laptop and server remained an investigation
topic.

These are historical troubleshooting details. Verify current addresses
and routes before using them operationally.

## 2.6 DevOps, Containers, and Version Control

### Docker / containers

-   Docker CLI.
-   Docker image discovery and container deployment.
-   Environment variables.
-   Port mapping.
-   Container naming.
-   Docker Compose exposure.
-   Docker Hub.
-   Container startup troubleshooting.
-   containerd troubleshooting exposure.

Historical environment details included Docker 29.5.3, containerd 2.2.1,
and Compose 5.1.3. Versions may have changed.

### Git / GitLab

-   Branch management.
-   Merge request preparation and adjustments.
-   Rebase operations.
-   Merge conflict investigation.
-   Untracked-file investigation.
-   Repository organization.
-   Environment-specific branch awareness.
-   Understanding staging vs production branch provenance.

### Other infrastructure exposure

-   Ansible deployment troubleshooting.
-   CI/CD concepts and automation workflow discussions.
-   SSH-based remote administration.
-   RabbitMQ management and queue troubleshooting.
-   Redis connection configuration exposure.
-   ClickHouse deployment/configuration troubleshooting.

### Historical learning exercise

-   KodeKloud Docker exercise using `kodekloud/simple-webapp`,
    `APP_COLOR=pink`, container `blue-app`, host port `38282` mapped to
    application port `8080`.
-   MySQL container exercise involving the root-password environment
    variable.

These demonstrate learning and practical exercises, not necessarily
production ownership.

## 2.7 Messaging and Robotics Integration Technologies

-   RabbitMQ.
-   AMQP.
-   Redis.
-   MQTT.
-   ROS2 integration exposure.
-   Robot connector and API bridge log investigation.
-   Event-driven workflow reasoning.

Queue names discussed include: - `bin_status_batch_gateway_queue` -
`config_ack_gateway_queue` - `CUSTOMER_UPDATE_QUEUE` -
`smart_bin_status_queue`

Robot-related topics discussed include: - `RB-AB007/led_color` -
`RB-AA001/set_network_parameter`

Do not describe the user as an advanced RabbitMQ, Redis, MQTT, or ROS2
administrator/developer. The evidence supports integration and
troubleshooting exposure.

## 2.8 Tools and Platforms

Used or discussed in practical work: - Postman / Postman CLI -
Selenium - Playwright - Java - JavaScript - Python (troubleshooting
exposure) - cURL - Git - GitLab - Docker - Docker Compose - Docker Hub -
Ubuntu - SSH - WireGuard - PostgreSQL - DBeaver - MySQL (container
exercise) - RabbitMQ Management - Redis - Ansible (troubleshooting
exposure) - KodeKloud - VS Code / terminal development environments -
Claude Code - ChatGPT

------------------------------------------------------------------------

# 3. Unbox Robotics and Warehouse Automation Domain Knowledge

This is a distinctive part of the user's experience.

## 3.1 Warehouse workflows

The user has worked with or investigated: - Parcel induction. - Parcel
scanning. - Shipment and order data. - Sorting and sortation. - Order
consolidation. - SKU-based sorting. - Chute allocation. - Bin allocation
and management. - Robot loading and unloading. - Station and feeder
workflows. - Parcel discard. - Bin-full and overflow scenarios. -
Duplicate parcel handling. - Operational state transitions.

## 3.2 ECS --- Equipment Control System

Exposure includes: - Bin status management. - Bin activation and
deactivation. - Bin readiness and fullness. - Zone-based operations. -
Robot load/unload events. - Robot and station integration. - Equipment
event validation. - MQTT-related robot command topics. -
State-transition and unexpected-state validation.

Important demonstrated detail: - For the ECS `/ecs/v3/update-bin-status`
workflow, the user explicitly established that `zone_id` must be
supplied as an HTTP header rather than in the request body. - Subsequent
investigations included `sensor` trigger behavior and bin update
failures. - Bin status cases discussed included W011 `binActive`, W012
`binDeactivated`, W013 `ready_to_pick` / `Ready_to_Pick`, and W014
`bin_stopped` / `binFull_PS`.

Treat exact endpoint behavior and environment IPs as version/environment
dependent; verify before reuse.

## 3.3 CBS --- Customer Business System

Exposure includes: - Shipment-information webhook. - Alternate-bin
handling. - Customer-specific business workflows. - Shipment and parcel
integration. - Customer configuration validation. - Sortation-related
assertions.

## 3.4 Sort-service and Induction

Exposure includes: - Induction UI test data. - Sort-service local
configuration. - Order consolidation. - Live-run configuration. - SKU
data pull configuration. - OAuth access and refresh tokens. - Chute and
bin resolution. - Parcel sorting and exception handling.

A notable investigation involved a 422 response from a `setLocalConfig`
workflow because `parcel_sorting.live_run.sku_data_pull` was missing.
The user searched `cms.ui_schema` for the setting.

------------------------------------------------------------------------

# 4. Soft Skills and Engineering Practices

Evidence from conversations supports the following:

## Problem solving

-   Root-cause investigation.
-   Analytical comparison of logs and payloads.
-   Debugging across application and infrastructure layers.
-   Breaking complex issues into smaller checks.
-   Identifying dependencies between services.
-   Investigating failures rather than accepting superficial success
    responses.
-   Working around environment and hardware blockers.

## Communication

-   Technical status updates.
-   QA progress reporting.
-   Professional follow-up messages.
-   Requirement clarification.
-   Documentation gap identification.
-   Knowledge-transfer follow-up.
-   Explaining technical blockers to relevant teams.

## Collaboration

-   Cross-functional coordination.
-   Receiving and using KT from colleagues.
-   Working with reviewers and merge request owners.
-   Coordinating test assertions and validation coverage.
-   Responding to manager feedback.

## Planning and organization

-   QA task tracking.
-   Coverage tracking.
-   Release validation planning.
-   Breaking down automation tasks.
-   Maintaining repository structure.
-   Tracking blockers and dependencies.
-   Prioritizing uncovered test scenarios.

## Engineering practices

-   Regression testing.
-   Risk-based and negative testing.
-   Reproducible test data.
-   Incremental automation improvement.
-   Configuration-driven testing interest.
-   Reusable test-suite design.
-   Documentation and onboarding.
-   Version control and merge request workflows.

## AI-assisted engineering

-   Prompt engineering for Claude Code.
-   Using AI to analyze repositories and generate technical
    documentation.
-   Turning requirements into detailed implementation prompts.
-   Using AI as a technical learning and troubleshooting assistant.
-   Exploring AI-assisted web application development.

Important distinction: AI-assisted work does not prove that every
generated implementation was independently authored or completed by the
user.

------------------------------------------------------------------------

# 5. Key Projects and Accomplishments

## 5.1 Unbox Robotics API Test Automation Suite

**Area:** QA Automation, API Testing, GitLab

-   Worked in the repository
    `unbox_robotics/sort-system/v3/test-automation-suite/api-test-automation-suite`.
-   Worked on automation suite maintenance, K9 automation cleanup,
    folder alignment, and merge request adjustments.
-   Investigated branches, rebasing, conflicts, and untracked files.
-   Tracked alternate-bin assertions, ECS fixes, customer-specific
    coverage, and regression work.
-   Identified opportunities to consolidate duplicated suites and
    improve maintainability.
-   Planned onboarding documentation for new joiners.

## 5.2 ECS API and Bin Status Validation

**Area:** API Testing, Postman, JSON, State Validation

-   Tested `/ecs/v3/update-bin-status`.
-   Established the required `zone_id` HTTP-header placement rather than
    request-body placement.
-   Investigated subsequent `sensor` trigger and bin-update failures.
-   Worked through W011--W014 bin-state scenarios.
-   Focused on unexpected state-transition detection, not only HTTP
    status validation.

## 5.3 Binola ECS Postman Testing

**Area:** Postman, REST APIs, Test Data

-   Used the Binola host `192.168.2.10` and distinguished it from a
    separate W-bins host.
-   Prepared unique shipment/barcode and packet data.
-   Worked with station, feeder, and robot identifiers.
-   Tested parcel scanning and discard flows using
    `/ecs/v1/discard_parcel`.

## 5.4 Unbox V4 Site Deployment and Troubleshooting

**Area:** Ubuntu, Docker, Ansible, GitLab, Infrastructure

-   Investigated site deployments across GXO, Myntra OC, HnM, and MR23
    environments.
-   Investigated image availability, containerd socket timeouts,
    container startup, and service failures.
-   Fixed or investigated `.unbox-v4` and `.unbox-config`
    ownership/permission problems.
-   Investigated configuration generation failures, including missing
    `clickhouse.yml` and `update_config_site` errors.
-   Worked with service ports, Redis limits, RabbitMQ
    queues/connections, and deployment configuration.

## 5.5 Induction and Sortation Testing

**Area:** Warehouse Automation, API Testing, Test Data

-   Generated unique shipment, order, barcode, and SKU data.
-   Designed multi-order and multi-barcode scenarios.
-   Investigated order consolidation and live-run configuration.
-   Investigated missing `sku_data_pull` configuration and a 422
    response.
-   Worked with token-generation and refresh-token configuration.
-   Investigated chute allocation, parcel scanning, and bin-resolution
    failures.

## 5.6 Robot Communication and MQTT Investigation

**Area:** Robotics Integration, MQTT, ECS

-   Investigated robot-related MQTT topics for LED and network parameter
    operations.
-   Examined robot connector and ROS2 API bridge logs.
-   Investigated load/unload events and corresponding states.
-   Worked with robot, feeder, station, and zone identifiers.

## 5.7 DHL Levis Software Validation

**Area:** Release QA, API Testing, Documentation

-   Validated putaway and bin/bag status workflows for DHL Levis.
-   Investigated bagging print failure reporting that no operational PRN
    template was uploaded despite templates and an online printer.
-   Investigated putaway notification 401 / invalid-token behavior.
-   Identified missing formal bin-allocation documentation for release
    testing.
-   Clarified that KT from Hardik and Ayush had taken place but a
    written document was still needed for test-case creation and
    execution.

## 5.8 Resource Allocation Portal

**Area:** Internal Web Application, Requirements, Workflow Design

-   Worked on the concept and requirements for an internal Unbox
    Robotics Resource Allocation Portal.
-   Defined User and Manager/Admin roles.
-   Defined first-time password setup and password-reset requirements.
-   Defined request approval/rejection and direct allocation.
-   Identified resource categories: Robots (V8/V9), Servers
    (rack/laptop), and configurable other products.
-   Designed combined robot/server resource requirement logic.
-   Defined dashboard information such as requester, requirements,
    allocation period, and approval status.
-   Worked with a Claude artifact concept involving `public/index.html`
    and `server.js`, with a goal of connecting the UI to a real API.

## 5.9 Interactive Unbox Robotics Website Concept

**Area:** Interactive Web Design, AI-assisted Development

-   Explored a Bruno Simon-inspired interactive website concept for
    Unbox Robotics.
-   Considered keyboard-controlled robot movement.
-   Designed a parcel induction interaction concept.
-   Considered sensors, LEDs, lift movement, and robot behavior.
-   Used the real warehouse automation domain as inspiration for the web
    experience.

## 5.10 Linux Networking and WireGuard

**Area:** Linux, Networking, VPN

-   Investigated communication between a physical laptop acting as a
    server and other machines.
-   Learned and troubleshot IP addressing, gateways, subnet masks,
    static IPs, and routes.
-   Inspected WireGuard interface and routes.
-   Investigated server-to-laptop and laptop-to-server reachability.

## 5.11 Docker and Containerization Learning

**Area:** Docker, Linux, Infrastructure Learning

-   Practiced running containers with environment variables.
-   Worked with `kodekloud/simple-webapp`, container naming, and
    host-to-container port mapping.
-   Investigated MySQL root-password environment configuration.
-   Explored Docker image discovery and deployment troubleshooting.
-   Investigated real Unbox container and containerd errors.

## 5.12 QA Documentation and Knowledge Sharing

**Area:** Technical Writing, Onboarding, Process Improvement

-   Identified the need for a new-joiner guide to the API automation
    suite.
-   Planned documentation around architecture, repository structure,
    execution, and workflow.
-   Identified gaps between verbal KT and formal test documentation.
-   Prepared technical updates, trackers, and meeting summaries.

------------------------------------------------------------------------

# 6. Work Environments and Technical Context

The user has discussed customer/site environments including: - GXO. -
Myntra OC. - H&M / HnM. - MR23. - DHL Levis. - Binola.

Historical deployment and troubleshooting context includes: - Unbox V4
Ubuntu environments. - GitLab installer and site projects. -
Environment-specific QA tags and branches. - Dockerized services. -
RabbitMQ and Redis. - Service-to-service communication. - Site-specific
configuration and deployment scripts.

Some historical project identifiers, IPs, image tags, and
credentials-like values may be obsolete. Do not assume they are current.
Never expose private infrastructure details in public-facing content
unless the user explicitly asks and confirms they are safe to share.

------------------------------------------------------------------------

# 7. Collaboration and Work Tracking Context

The user has discussed: - K9 automation completion and cleanup. - Final
merge request adjustments. - Post-activation MR dependencies. -
Alternate-bin assertions. - Myntra OC tag `v6.2.2-qa1` CBS coverage. -
ECS fixes. - GXO activation fixes. - MR setup, coverage, and issue
tracking. - QA tracker maintenance. - Manager feedback concerning
communication and collaboration. - The importance of sharing ongoing
automation improvements with the wider team.

These details can help an AI assistant understand the user's work
context, but should not be presented as quantified accomplishments
unless exact counts and outcomes are confirmed.

------------------------------------------------------------------------

# 8. Historical Self-Assessments and Learning Areas

On 2026-10-05, the user historically rated: - Playwright automation:
3/5. - DevOps: 2/5.

Treat these as historical self-ratings, not current proficiency scores.

Learning and development topics discussed: - Playwright automation. -
Docker and containerization. - Linux networking. - IP addressing,
routing, and VPN. - RabbitMQ and messaging fundamentals. - Better
automation framework design. - Configuration-driven execution. -
Technical documentation. - CI/CD and DevOps fundamentals.

------------------------------------------------------------------------

# 9. Evidence-Based Proficiency Guide

The following is a qualitative interpretation of the available evidence,
not a formal skills assessment.

  -----------------------------------------------------------------------
  Area                                Evidence-based description
  ----------------------------------- -----------------------------------
  API Testing                         Strong demonstrated practical
                                      experience

  Manual / Functional QA              Strong demonstrated practical
                                      experience

  Regression / Integration Testing    Repeated practical experience

  QA Automation                       Practical experience; continuing to
                                      develop architecture depth

  Postman / cURL                      Repeated hands-on use

  Java / Selenium                     Practical automation exposure

  Playwright                          Developing; automation work and
                                      migration discussions

  Linux / Ubuntu                      Practical troubleshooting and CLI
                                      use

  Git / GitLab                        Practical repository and branch
                                      workflow experience

  Docker                              Practical use and troubleshooting;
                                      developing depth

  SQL / PostgreSQL                    Query and investigation exposure

  Networking                          Developing practical understanding

  RabbitMQ / Redis                    Configuration and troubleshooting
                                      exposure

  MQTT / ROS2                         Robotics integration exposure

  Ansible                             Deployment troubleshooting exposure

  Advanced cloud / Kubernetes         Not established by current evidence

  Advanced Jenkins pipeline           Not established by current evidence
  engineering                         

  Advanced Python development         Not established by current evidence
  -----------------------------------------------------------------------

------------------------------------------------------------------------

# 10. Resume-Ready Skills Summary

Use this as a starting point and tailor it to the target role.

## Technical Skills

**QA & Test Automation:** API Testing, Manual Testing, Functional
Testing, Regression Testing, Integration Testing, End-to-End Testing,
Test Case Design, Test Data Generation, Negative Testing, Test
Assertions, Java, Selenium, Playwright (developing proficiency),
Postman, Postman CLI, cURL.

**Programming & Scripting:** Java, JavaScript, Python
(scripting/troubleshooting exposure), Bash/Shell, SQL, JSON, YAML, HTML,
CSS.

**DevOps & Infrastructure:** Ubuntu Linux, Docker, Docker Compose, Git,
GitLab, SSH, WireGuard, Networking Fundamentals, Ansible (exposure),
CI/CD concepts.

**Database & Backend:** PostgreSQL, MySQL (container exposure), DBeaver,
RabbitMQ, AMQP, Redis, MQTT, REST APIs, Webhooks, OAuth configuration.

**Domain Knowledge:** Warehouse Automation, Robotics Integration, ECS,
CBS, Parcel Induction, Sortation, Order Consolidation, Bin Allocation,
Robot Workflow Validation.

**Professional Skills:** Root Cause Analysis, Analytical Problem
Solving, Technical Documentation, Test Planning, Defect Investigation,
Cross-functional Collaboration, Release Validation, Knowledge Sharing,
Task Tracking.

------------------------------------------------------------------------

# 11. Career Positioning

A credible professional headline:

**QA Automation Engineer \| API Testing \| Java & Selenium \| Playwright
\| Linux \| Docker \| GitLab \| Warehouse Robotics**

Alternative:

**QA Engineer focused on API Automation, Backend Integration Testing,
and Warehouse Robotics Systems**

Potential next career step: **SDET / QA Automation Engineer with
stronger infrastructure and CI/CD capabilities.**

Recommended growth priorities: 1. Build stronger JavaScript/TypeScript
fundamentals. 2. Develop a maintainable Playwright automation framework.
3. Demonstrate reusable API automation architecture. 4. Run automation
suites through Docker. 5. Implement and maintain CI/CD pipelines. 6.
Improve SQL and database-backed test validation. 7. Strengthen Linux and
networking troubleshooting. 8. Build clear test reports, logs, and
failure diagnostics. 9. Document measurable outcomes such as execution
time, test count, coverage, defect detection, and maintenance reduction.

------------------------------------------------------------------------

# 12. Instructions for AI Assistants Using This Profile

When this file is supplied as context, follow these instructions:

1.  Treat this document as background about the user's technical
    experience and work context.
2.  Do not assume every listed technology is mastered. Follow the
    proficiency descriptions.
3.  Distinguish between:
    -   Hands-on implementation.
    -   Testing and validation.
    -   Troubleshooting exposure.
    -   Learning or exploration.
    -   Planned work.
4.  Do not invent projects, metrics, responsibilities, certifications,
    years of experience, or outcomes.
5.  When preparing a resume, prioritize QA automation, API testing,
    backend integration, Linux, Docker, Git/GitLab, and warehouse
    robotics domain experience.
6.  When explaining technical topics, use practical examples relevant to
    APIs, Linux, Docker, automation, and warehouse robotics.
7.  For troubleshooting, proceed step by step. Explain what each command
    does, what output to expect, and how to interpret errors.
8.  For API testing, clearly separate headers, request body, URL,
    authentication, expected response, and business-state assertions.
9.  For automation design, favor maintainable, reusable,
    configuration-driven solutions rather than one-off scripts.
10. For technical documentation, write for a new joiner: explain
    purpose, architecture, prerequisites, setup, execution, examples,
    troubleshooting, and ownership.
11. Ask for missing information when it materially affects correctness.
    Do not guess current IPs, service versions, environment URLs, branch
    status, or credentials.
12. Keep internal company infrastructure information confidential and do
    not put sensitive details into public documents without explicit
    approval.
13. If a task is a learning exercise, explain concepts clearly and build
    from fundamentals rather than assuming expert-level knowledge.
14. Help the user turn real work into measurable resume accomplishments,
    but ask for metrics rather than fabricating them.

------------------------------------------------------------------------

# 13. Important Limitations and Update Notes

-   This profile is based on conversation history and stored context
    available through November 2026.
-   It is not a complete employment history.
-   Job title, total years of experience, education, certifications,
    exact ownership, and measurable project outcomes have not been fully
    established here.
-   Some project details are historical and may have changed.
-   Some technologies were discussed in a learning or troubleshooting
    context rather than used in production.
-   Review this document periodically and update it when the user
    completes new projects or gains deeper proficiency.

**End of AI context profile.**
