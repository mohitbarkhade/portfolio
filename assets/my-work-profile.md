# About me: work profile for AI assistants

> Confidential, Unboxrobotics internal. This file names customers and internal systems, so share it only with company-approved AI tools.
>
> Last updated 28 November 2026. Compiled from my Claude chats (May to November 2026) and a career interview in November 2026.

## How to use this file

Read this before helping me. Each skill has a tag showing how much hands-on experience is behind it, so you can pitch your help at the right level:

- **[own]** I do this myself, or wrote it myself.
- **[guided]** I've done it hands-on, with an AI walking me through each step. Explain the why, not just the commands.
- **[learning]** Started or planned, not yet done. Teach it from the basics.

## Who I am

- QA Automation Engineer (in Test) at Unboxrobotics, a warehouse robotics company that builds robotic parcel sortation and order consolidation systems. My previous role was also QA Automation Engineer.
- I was hired for front-end (UI) test automation with Selenium or Playwright. Most of my automation work here has been backend API automation in JavaScript.
- My job is to validate every new release, automate test cases and support site work. Beyond test automation, I've taken on server setup, hardware configuration, infrastructure tasks and Ansible-based deployment support, all of it new to me in 2026.
- Customer projects: GXO (my first and the most complex), Myntra K9, Myntra Order Consolidation (Binola, Bhiwandi and Bilaspur sites), Saiet, DHL H&M, Vinted Go, Inditex and Mondial Relay.

## My goal for 2027

- Move into DevOps through an internal move to the DevOps team. My planned order is Docker, then CI/CD with Jenkins, then Kubernetes.
- What I want more of is building new things. My interest in DevOps began when a senior developer containerized and hosted the robot allocation site I built.
- Management has asked me to learn CI/CD and to pick up work such as risk management and building a CI/CD pipeline on my own initiative.
- Where I am now: I operate containers, but I haven't yet written a Dockerfile or a CI/CD pipeline myself, and I've had no CI/CD or Docker tickets.
- My confirmed focus (November 2026): start real DevOps work on something I already own, the team's test automation suite. Today it is configured with credentials and IPs and started by hand for each run.
- The pattern to push me on: I tend to wait to be given DevOps work instead of starting on what I own.
- Earlier OKR (July 2026): build the CBS sanity automation suite end to end.

## Constraints and how I like to work

- Site validation often crowds out automation and learning, so I rarely have time to build new skills (July 2026).
- I'm more interested in writing automation scripts than in application development (July 2026).
- I learn through Udemy, Claude courses, a Docker course and a Postman course. The company is getting a Postman enterprise subscription.
- How I like answers (from the answer guide I set up in November 2026):
  - Put the answer first: the cause, result or decision in the first sentence.
  - Include only what I need to act, with exact values such as the log line, the value or the ticket number.
  - Use plain words and short sentences, and explain any technical term I didn't use myself.
  - Add one small example, with my real data when you have it.
  - For comparisons, show only the differences and gaps, then say the rest matches.
  - Default to a short paragraph. For a deliverable (script, test cases, ticket, email), give the finished thing plus two or three lines on how to use it.

## Technical skills

### Testing and QA

- [own] Release validation, end to end. For each new tag I read the validation note, discuss logic and edge cases with developers, write test cases, review coverage, run the automation suite, cover the rest manually, review failures with developers (configuration issue or real defect), raise bugs and submit the report.
- [own] Coverage rule: anything covered by automation is not retested manually.
- [own] API test automation in the team's Node.js suite: building and maintaining test cases for K9 and GXO, and automating the DHL H&M undo-order and undo-wave flows.
- [own] UI test automation with Selenium and JavaScript, my original specialty.
- [own] Negative-path testing: designing scans and payloads that hit one specific rejection code, such as RJT19 (data not found) instead of RJT28 (no valid barcode), or RJT27 for already-picked items.
- [own] Test data design: I set the rules (fresh IDs with barcodes kept fixed, minimal carton, order and item sets, fixed-width inbound files, printable barcode labels) and have an AI generate the files.
- [own] Checking a service's numbers against the database: I validated System Availability Service results by querying the database and calculating availability myself. I want automation that checks the developer's logic independently instead of repeating it.
- [own] Test catalogs and validation reports, built with AI help: the GXO CBS catalog (96 cases sorted by automation feasibility) and the Vinted Go v1.1.0-qa2 validation report (66 cases).
- [own] Testing with physical hardware: scanners, printed labels, controllers and bins.
- [own] REST APIs by hand: Swagger UI, curl and JSON payloads.

### Infrastructure and DevOps-adjacent

- [own] Docker and Docker Compose as an operator: restarting stacks with `docker compose down` and `docker compose up --build`, and opening a shell in a running container.
- [learning] Writing a Dockerfile from scratch.
- [guided] Running and troubleshooting the Docker-based V4 stack: the Ansible-based installer, missing site config, a full disk, Docker's "unsupported shim version" error, and a clean wipe and reinstall.
- [guided] PostgreSQL high availability: Patroni and etcd in Podman pairing two Postgres servers so PgBouncer and watchdog failover could be tested, including reading the Patroni and etcd logs.
- [guided] Startup preflight for the test suite's Express server: it refuses to start unless Postgres, Redis, RabbitMQ and PostgREST are reachable, and logs every failure. I built it with an AI drafting the code and the GitLab merge request steps.
- [guided] Git and GitLab: branch, commit, push, merge request and review comments.
- [own] Linux (Ubuntu) servers: I've set up many servers, including on my own laptop, and work over SSH.
- [guided] Installing and fixing services on Ubuntu, such as Redis and DBeaver.
- [guided] Networking: WireGuard VPN client setup and troubleshooting (address conflicts, DNS), static IPs and the Windows hosts file.
- [own] Network diagnosis: I worked out that my laptop server became unreachable over VPN because clients were hardcoded to its office IP.
- [own] MQTT: checking controller traffic with `mosquitto_sub`.
- [own] Databases: running SQL inserts and checks in DBeaver, and querying data to validate service output.

### Hardware and site work

- [own] Barricading controllers: moving their configuration between servers, editing server IP and MAC address, and pushing config through the controller API.
- [own] Smart bins: moving bins from dummy ACK to a real hardware controller.
- [own] Bin LED and buzzer states: 13 states given unique colors with a severity-based blink and buzzer scheme (colors designed with AI).
- [own] Binning, tower lamps, dimension-weighing and camera setup, plus the basics of robot hardware such as motors.

### Web development

- [own] Built a portfolio website (October 2026) and the internal robot allocation site, after practising HTML, CSS and JavaScript through small projects (forms, file upload, styling) in mid-2026.
- The languages and frameworks used for these two sites aren't recorded in this file, so ask me.

### AI-assisted work

- [own] Claude Code for site automation, with CLAUDE.md project context files for GXO, Myntra K9 and Mondial Relay.
- [own] Claude connectors for Jira and Gmail to work on test cases and reports, and Claude for log analysis and debugging.
- [own] Getting into a new customer integration by working through its specs with an AI.

## Domain knowledge

- Warehouse sortation and order consolidation: sort service resolution, label regex configuration (start and end index), chute configuration and sort codes (including a fallback chute for unmatched shipments), rejection codes, the packet lifecycle (open, overflow, closed), putaway, bin flush, waves and inbound interface files (IM, IC, SR).
- System modules: ECS, CBS, RCS, CMS, Sort Service, Feeder App and Bundl App.
- [learning] The commercial side: throughput (PPH), dwell time, and opex versus capex.

## Soft skills

- [own] Working with developers: reviewing coverage, explaining failures and agreeing on the root cause.
- [own] Status reporting: Jira for tasks, Google Chat groups for blockers, and email for closed reports and covered test cases.
- [own] Procedure writing: step-by-step guides with a check at every stage, formatted to the company SDD template.
- [own] Ownership beyond my role: server, hardware, infrastructure and deployment work outside my test automation remit.
- [own] Teaching new joiners what I know.
- [own] Self-directed learning aimed at the tools the company uses.

## Projects and accomplishments

- **Robot allocation site.** An internal tool where anyone can request a robot and the manager in charge of robots approves based on availability. I built it; a senior developer containerized and hosted it so everyone can use it.
- **Portfolio website.** Built in October 2026.
- **Test suite startup preflight.** Health checks so the suite never runs against a broken environment.
- **Barricading migration procedure.** My 18-step procedure for moving the barricading subsystem to a new server (Docker restart, per-controller API calls, MQTT check, dashboard setting), turned into a formal SDD.
- **Smart Bin hardware setup guide.** Moving bins from dummy ACK to real controllers (bin config, SQL insert in DBeaver, table check, UI check), built up over several versions into a formal guide.
- **PgBouncer and watchdog test environment.** Two Postgres servers paired under Patroni and etcd in Podman so the failover features could be tested.
- **V4 deployments.** Ran Docker-based V4 installs on Ubuntu servers and worked through failures: missing site config, a full disk and a Docker shim error.
- **GXO CBS test catalog.** 96 cases across about 20 sub-modules, sorted into API-automatable, UI and hardware-only, as groundwork for the CBS sanity suite.
- **Vinted Go v1.1.0-qa2 validation report.** 66 cases across ECS, Sort Service, CMS, mock UI, regression and carry-over, built with AI from the release's validation note and my earlier test results.
- **Myntra K9 and Order Consolidation.** Aligned chute configuration with sortation data (adding fallback chute A014), validated label configs, and tested rejection paths across sites.
- **DHL H&M.** Started automating the undo-order and undo-wave flows.
- **System Availability Service.** Validated results by hand against the database, then set out how to automate that check independently of the developer's logic (strategy drafted with AI).

## Not yet demonstrated

- Writing a Dockerfile from scratch.
- CI/CD pipelines, Jenkins and Kubernetes.
- Postman (course started) and Playwright (planned).
- Cron scheduling.

## Accuracy notes

- Don't credit me with finding the Myntra label `end_index` bug (an AI spotted it) or with the UAT putaway error breakdown (it came from an integration document I was given). Older drafts of my self-assessment claim both.

## Sources

Claude chats from May to November 2026, by month:

- November: My 2027 career interview, Opus cheat sheet setup, GXO information.
- October: Express server startup dependency health checks, Myntra Binola, Indetix PG bouncer, DHL and H&M shipping.
- September: Mondial Relay, Cron job duration query, Myntra K9.
- July: Six-month performance review and deliverables, Terminal undo and redo commands, Accessing laptop server through VPN with static IP, Barricading configuration setup guide.
- June: Validation report for Vinted Go v1.1.0-qa2, Automating availability service validation testing, API test automation suite setup, Wide barcode requirements, Updating item and consolidation IDs while preserving barcode, Editing cron timers in Docker containers, Button color not displaying, Creating multiple orders with barcodes, Installing DBeaver on Ubuntu.
- May: Help me understand a complex topic from scratch (Smart Bin guide), Chute configuration and sortation alignment, Bag code mapping configuration, Bin state LED color configuration, Installing Redis on Ubuntu, Adding server IP to Windows hosts file, Prometheus configuration file missing error, Running JavaScript from VS Code, and four WireGuard chats.
