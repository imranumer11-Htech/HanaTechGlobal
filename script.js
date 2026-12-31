const brochureByVendor = {
  'AWS': 'brochures/aws-saa-exam-guide-latest.pdf',
  'Microsoft': 'brochures/microsoft-certification-poster-latest.pdf',
  'Oracle': 'brochures/oracle-oci-foundations-study-guide-latest.pdf',
  'Autodesk': 'brochures/microsoft-certification-poster-latest.pdf',
  'Android': 'brochures/microsoft-certification-poster-latest.pdf',
  'OpenAI': 'brochures/microsoft-certification-poster-latest.pdf',
  'PeopleCert': 'brochures/itil-and-service-management-brochure.pdf',
  'PMI': 'brochures/pmi-pmp-handbook-latest.pdf',
  'PMI-CAPM': 'brochures/pmi-capm-handbook-latest.pdf',
  'Default': 'brochures/microsoft-certification-poster-latest.pdf'
};

const courseCatalog = [
  { name: 'AWS Cloud Practitioner', category: 'cloud', vendor: 'AWS', description: 'Foundational cloud concepts, billing, architecture basics, and AWS core services for new cloud professionals.' },
  { name: 'AWS Solutions Architect Associate', category: 'cloud', vendor: 'AWS', description: 'Design secure, resilient, and cost-efficient architectures using AWS compute, storage, and networking services.' },
  { name: 'AWS SysOps Administrator', category: 'cloud', vendor: 'AWS', description: 'Operate and monitor AWS workloads with a focus on reliability, automation, governance, and incident response.' },
  { name: 'AWS DevOps Engineer Professional', category: 'cloud', vendor: 'AWS', description: 'Build CI/CD pipelines, automate infrastructure, and manage observability and deployment at scale.' },
  { name: 'Microsoft Azure Fundamentals (AZ-900)', category: 'cloud', vendor: 'Microsoft', description: 'Entry-level Azure concepts covering cloud models, core services, governance, security, and pricing.' },
  { name: 'Microsoft Azure Administrator (AZ-104)', category: 'cloud', vendor: 'Microsoft', description: 'Manage Azure identities, compute, networking, storage, and backup in real enterprise scenarios.' },
  { name: 'Microsoft Azure Solutions Architect (AZ-305)', category: 'cloud', vendor: 'Microsoft', description: 'Design architecture solutions for identity, infrastructure, data platforms, and business continuity on Azure.' },
  { name: 'Microsoft Azure DevOps Engineer (AZ-400)', category: 'cloud', vendor: 'Microsoft', description: 'Implement DevOps practices across source control, pipelines, testing, release management, and monitoring.' },
  { name: 'Google Cloud Associate Cloud Engineer', category: 'cloud', vendor: 'Google Cloud', description: 'Deploy and operate cloud solutions on GCP including IAM, compute, networking, and logging.' },
  { name: 'Google Cloud Professional Cloud Architect', category: 'cloud', vendor: 'Google Cloud', description: 'Architect enterprise-grade GCP solutions with emphasis on security, operations, and business alignment.' },
  { name: 'Oracle Cloud Infrastructure Foundations', category: 'cloud', vendor: 'Oracle', description: 'Understand OCI services, cloud economics, governance, and basic architecture best practices.' },
  { name: 'Oracle Database Administration', category: 'cloud', vendor: 'Oracle', description: 'Manage Oracle database installation, backup, performance tuning, and day-to-day administration.' },
  { name: 'Red Hat System Administration (RHCSA)', category: 'devops', vendor: 'Red Hat', description: 'Hands-on Linux administration including users, storage, services, security controls, and automation basics.' },
  { name: 'Red Hat Engineer (RHCE)', category: 'devops', vendor: 'Red Hat', description: 'Advanced Linux automation and configuration management with Ansible for production environments.' },
  { name: 'Linux Administration', category: 'devops', vendor: 'Linux', description: 'Core Linux skills for operations teams including shell, services, permissions, and package management.' },
  { name: 'Certified Kubernetes Administrator (CKA)', category: 'devops', vendor: 'CNCF', description: 'Administer Kubernetes clusters with focus on networking, scheduling, security, and troubleshooting.' },
  { name: 'Certified Kubernetes Application Developer (CKAD)', category: 'devops', vendor: 'CNCF', description: 'Build and deploy cloud-native applications on Kubernetes using best practices and container workflows.' },
  { name: 'Docker and Containerization', category: 'devops', vendor: 'Docker', description: 'Containerize applications, optimize images, and run local-to-cloud deployment workflows.' },
  { name: 'HashiCorp Terraform Associate', category: 'devops', vendor: 'HashiCorp', description: 'Automate infrastructure provisioning with Terraform modules, state, and multi-environment workflows.' },
  { name: 'Ansible Automation', category: 'devops', vendor: 'Red Hat', description: 'Use Ansible playbooks for server configuration, orchestration, and operational automation.' },
  { name: 'Cisco CCNA', category: 'networking', vendor: 'Cisco', description: 'Networking fundamentals including routing, switching, IP services, security basics, and automation.' },
  { name: 'Cisco CCNP Enterprise', category: 'networking', vendor: 'Cisco', description: 'Advanced enterprise networking architecture, troubleshooting, and secure infrastructure operations.' },
  { name: 'Palo Alto Network Security Administrator', category: 'networking', vendor: 'Palo Alto', description: 'Configure and manage Palo Alto firewalls, security policies, and network threat prevention.' },
  { name: 'Fortinet NSE 4', category: 'networking', vendor: 'Fortinet', description: 'Operate FortiGate environments with practical security controls, VPN, and policy management.' },
  { name: 'CompTIA A+', category: 'networking', vendor: 'CompTIA', description: 'Entry-level IT support and troubleshooting for hardware, operating systems, and endpoint security.' },
  { name: 'CompTIA Network+', category: 'networking', vendor: 'CompTIA', description: 'Build practical networking skills including topology, protocols, operations, and troubleshooting.' },
  { name: 'CompTIA Security+', category: 'security', vendor: 'CompTIA', description: 'Baseline cybersecurity skills covering threats, controls, risk, cryptography, and operations.' },
  { name: 'Certified Ethical Hacker (CEH)', category: 'security', vendor: 'EC-Council', description: 'Ethical hacking techniques, vulnerability analysis, and penetration testing workflows.' },
  { name: 'Computer Hacking Forensic Investigator (CHFI)', category: 'security', vendor: 'EC-Council', description: 'Digital forensics processes for evidence collection, analysis, incident reconstruction, and reporting.' },
  { name: 'Certified Information Systems Security Professional (CISSP)', category: 'security', vendor: 'ISC2', description: 'Advanced security leadership curriculum across governance, risk, architecture, and security operations.' },
  { name: 'Certified Information Security Manager (CISM)', category: 'security', vendor: 'ISACA', description: 'Information security management aligned to risk, governance, program development, and incident handling.' },
  { name: 'ISO 27001 Lead Implementer', category: 'security', vendor: 'PECB', description: 'Implement and manage ISMS controls and audit-ready processes aligned with ISO 27001 standards.' },
  { name: 'SOC Analyst Program', category: 'security', vendor: 'SOC', description: 'Blue-team monitoring and alert investigation using SOC processes, SIEM, and response playbooks.' },
  { name: 'Penetration Testing with Kali Linux', category: 'security', vendor: 'OffSec', description: 'Hands-on penetration testing labs for reconnaissance, exploitation, privilege escalation, and reporting.' },
  { name: 'ITIL 4 Foundation', category: 'enterprise', vendor: 'PeopleCert', description: 'IT service management framework for value delivery, service lifecycle, and continual improvement.' },
  { name: 'ITIL 4 Foundation Plus Latest-Version Readiness', category: 'enterprise', vendor: 'PeopleCert', description: 'ITIL 4 Foundation concepts, exam preparation, and a practical briefing on latest ITIL framework updates requested by service teams.' },
  { name: 'ITIL 4 Create, Deliver and Support', category: 'enterprise', vendor: 'PeopleCert', description: 'Specialist service-management training for value streams, support practices, live service delivery, and continual improvement.' },
  { name: 'ITIL 4 Drive Stakeholder Value', category: 'enterprise', vendor: 'PeopleCert', description: 'Customer journeys, stakeholder relationships, service interactions, onboarding, communication, and value co-creation.' },
  { name: 'ITIL 4 Direct, Plan and Improve', category: 'enterprise', vendor: 'PeopleCert', description: 'Governance, planning, measurement, change enablement, and continual improvement for IT service teams.' },
  { name: 'ITIL 4 Digital and IT Strategy', category: 'enterprise', vendor: 'PeopleCert', description: 'Strategic service management for digital organizations, risk, operating models, innovation, and transformation planning.' },
  { name: 'Project Management Professional (PMP)', category: 'project', vendor: 'PMI', description: 'Comprehensive project leadership across predictive, agile, and hybrid delivery models.' },
  { name: 'Certified Associate in Project Management (CAPM)', category: 'project', vendor: 'PMI-CAPM', description: 'Core project management principles, terminology, and execution practices for emerging PM professionals.' },
  { name: 'Certified Project Management for AI (CPMAI+E)', category: 'project', vendor: 'USAII', description: 'Plan and manage AI projects with governance, model lifecycle, and business-value alignment.' },
  { name: 'PRINCE2 Foundation', category: 'project', vendor: 'PeopleCert', description: 'Structured project methodology for controlled delivery, roles, governance, and quality management.' },
  { name: 'Certified ScrumMaster (CSM)', category: 'project', vendor: 'Scrum Alliance', description: 'Scrum ceremonies, team facilitation, agile mindset, and practical sprint execution techniques.' },
  { name: 'Certified Scrum Product Owner (CSPO)', category: 'project', vendor: 'Scrum Alliance', description: 'Product ownership practices including backlog strategy, stakeholder value, and release planning.' },
  { name: 'AgilePM Foundation', category: 'project', vendor: 'APMG', description: 'Agile project governance with iterative delivery, collaboration, and adaptive planning.' },
  { name: 'Microsoft Power BI Data Analyst (PL-300)', category: 'dataai', vendor: 'Microsoft', description: 'Model, transform, and visualize business data using Power BI for actionable decision-making.' },
  { name: 'Data Science with Python', category: 'dataai', vendor: 'Python', description: 'Data analysis, visualization, statistics, and machine learning workflows using Python libraries.' },
  { name: 'Machine Learning Engineering on AWS', category: 'dataai', vendor: 'AWS', description: 'End-to-end ML lifecycle on AWS including training, deployment, monitoring, and MLOps.' },
  { name: 'Generative AI with Azure OpenAI', category: 'dataai', vendor: 'Microsoft', description: 'Build enterprise GenAI solutions with Azure OpenAI, prompt design, and responsible AI controls.' },
  { name: 'Generative AI for Business Leaders', category: 'dataai', vendor: 'AI Strategy', description: 'Business-focused GenAI adoption, governance, use-case prioritization, and transformation strategy.' },
  { name: 'ChatGPT and Prompt Engineering for Professionals', category: 'dataai', vendor: 'OpenAI', description: 'Master practical prompting patterns, workflow automation, and responsible AI usage with ChatGPT for daily work.' },
  { name: 'Prompt Engineering for Enterprise Productivity', category: 'dataai', vendor: 'OpenAI', description: 'Design reusable prompt frameworks and team-ready AI workflows for business analysis, documentation, and communication.' },
  { name: 'Salesforce Administrator', category: 'enterprise', vendor: 'Salesforce', description: 'Configure and manage Salesforce orgs, security model, reports, and business process automation.' },
  { name: 'ServiceNow System Administrator', category: 'enterprise', vendor: 'ServiceNow', description: 'Administer ServiceNow platform features including workflows, catalog, security, and operations.' },
  { name: 'Full Stack Web Development (MERN)', category: 'enterprise', vendor: 'MERN', description: 'Build modern web applications using MongoDB, Express, React, and Node with deployment best practices.' },
  { name: 'Autodesk AutoCAD Professional', category: 'enterprise', vendor: 'Autodesk', description: 'Create precise 2D drawings and foundational 3D models for engineering, architecture, and drafting workflows.' },
  { name: 'BIM with Autodesk Revit', category: 'enterprise', vendor: 'Autodesk', description: 'Develop BIM-ready building models, project documentation, and coordinated design deliverables in Autodesk Revit.' },
  { name: 'BIM Coordination with Navisworks', category: 'enterprise', vendor: 'Autodesk', description: 'Perform model aggregation, clash detection, and coordination review for multi-discipline BIM projects.' },
  { name: 'Android App Development with Kotlin', category: 'enterprise', vendor: 'Android', description: 'Build modern Android apps using Kotlin, activities, fragments, APIs, and production-ready development practices.' },
  { name: 'Advanced Android Architecture and Jetpack', category: 'enterprise', vendor: 'Android', description: 'Implement scalable Android app architecture using Jetpack components, clean patterns, and performance optimization.' }
];

// Additional current learning tracks that broaden the existing catalogue.
// Certification codes below are included only where verified against the
// issuing vendor's current credential catalog; other entries are clearly
// positioned as technology training courses.
courseCatalog.push(
  { name: 'Microsoft Certified: Azure AI Apps and Agents Developer Associate (AI-103)', category: 'Artificial Intelligence & Generative AI', vendor: 'Microsoft', description: 'Develop and deploy AI applications and agents with Microsoft Foundry, Azure AI services, orchestration, and responsible AI practices.' },
  { name: 'Microsoft Certified: Azure AI Cloud Developer Associate (AI-200)', category: 'Artificial Intelligence & Generative AI', vendor: 'Microsoft', description: 'Develop AI-enabled cloud applications with Azure services, model integration, application architecture, and security.' },
  { name: 'Microsoft Certified: Machine Learning Operations Engineer Associate (AI-300)', category: 'Artificial Intelligence & Generative AI', vendor: 'Microsoft', description: 'Build, deploy, monitor, and manage machine learning and generative AI workloads using Microsoft Azure services and MLOps practices.' },
  { name: 'Microsoft Certified: AI Agent Builder Associate (AB-620)', category: 'Artificial Intelligence & Generative AI', vendor: 'Microsoft', description: 'Design, build, and manage AI agents using Microsoft Copilot Studio and connected business data.' },
  { name: 'Microsoft Certified: Intelligent Applications Builder Associate (AB-410)', category: 'Microsoft', vendor: 'Microsoft', description: 'Build AI-powered business applications with Microsoft Power Platform, Copilot features, Dataverse, and low-code automation.' },
  { name: 'Microsoft Certified: Agentic AI Business Solutions Architect Expert (AB-100)', category: 'Artificial Intelligence & Generative AI', vendor: 'Microsoft', description: 'Architect enterprise agentic AI solutions across Microsoft business applications, Copilot Studio, and Microsoft Foundry. Review the current prerequisite pathway alongside AB-100 preparation.' },
  { name: 'Microsoft Certified: Azure AI Fundamentals (AI-901)', category: 'Artificial Intelligence & Generative AI', vendor: 'Microsoft', description: 'Learn foundational AI concepts and Azure AI services, including machine learning, generative AI, and responsible AI.' },
  { name: 'Microsoft 365 Certified: Copilot and Agent Administration Fundamentals (AB-900)', category: 'Microsoft', vendor: 'Microsoft', description: 'Learn Microsoft 365 administration, Copilot and agent management, data protection, identity, and governance fundamentals.' },
  { name: 'Microsoft 365 Certified: Microsoft 365 and AI Services Administrator Associate', category: 'Microsoft', vendor: 'Microsoft', description: 'Administer Microsoft 365 services and AI workloads, including security, identity, data protection, and service operations.' },
  { name: 'Microsoft 365 Certified: Teams Administrator Associate', category: 'Microsoft', vendor: 'Microsoft', description: 'Plan, configure, and manage Microsoft Teams collaboration, meetings, calling, and governance.' },
  { name: 'SharePoint Online Administration and Site Management', category: 'Microsoft', vendor: 'Microsoft', description: 'Configure SharePoint Online sites, permissions, sharing, content governance, and collaboration workflows.' },
  { name: 'Windows Server Administration and Hybrid Infrastructure', category: 'Microsoft', vendor: 'Microsoft', description: 'Manage Windows Server roles, identity, storage, networking, security, and hybrid operations.' },
  { name: 'Microsoft SQL Server Administration and Development', category: 'Microsoft', vendor: 'Microsoft', description: 'Administer SQL Server databases and develop data solutions with T-SQL, backup, security, and performance practices.' },
  { name: 'Microsoft Dynamics 365 Finance and Operations Fundamentals', category: 'Microsoft', vendor: 'Microsoft', description: 'Explore finance and operations business processes, application configuration, and core Dynamics 365 workflows.' },
  { name: 'AWS Certified AI Practitioner', category: 'Artificial Intelligence & Generative AI', vendor: 'AWS', description: 'Prepare for foundational knowledge of AI, machine learning, generative AI concepts, and AWS AI services.' },
  { name: 'AWS Certified Machine Learning Engineer - Associate', category: 'Artificial Intelligence & Generative AI', vendor: 'AWS', description: 'Prepare to implement, deploy, and maintain production machine learning solutions using AWS services.' },
  { name: 'Google Cloud Professional Machine Learning Engineer', category: 'Artificial Intelligence & Generative AI', vendor: 'Google Cloud', description: 'Design, build, productionize, and optimize machine learning solutions on Google Cloud, including MLOps and responsible AI.' },
  { name: 'OpenAI API Application Development', category: 'Artificial Intelligence & Generative AI', vendor: 'OpenAI', description: 'Build applications that use OpenAI APIs, structured outputs, tool calling, evaluation, and secure application patterns.' },
  { name: 'Claude and Claude Code for Developers', category: 'Artificial Intelligence & Generative AI', vendor: 'Anthropic', description: 'Use Claude and Claude Code for software development, repository workflows, tool use, and responsible AI-assisted coding.' },
  { name: 'GitHub Copilot for Developers', category: 'Artificial Intelligence & Generative AI', vendor: 'GitHub', description: 'Apply GitHub Copilot across coding, testing, code review, and agentic development workflows.' },
  { name: 'Microsoft Copilot Studio: Build and Govern AI Agents', category: 'Artificial Intelligence & Generative AI', vendor: 'Microsoft', description: 'Create, connect, test, publish, and govern custom agents using Microsoft Copilot Studio.' },
  { name: 'Deep Learning with Python and PyTorch', category: 'Artificial Intelligence & Generative AI', vendor: 'Python', description: 'Build neural network models with PyTorch and learn practical workflows for training, evaluation, and deployment.' },
  { name: 'Microsoft Fabric Analytics Engineer Associate (DP-600)', category: 'Microsoft', vendor: 'Microsoft', description: 'Prepare analytics assets, semantic models, and enterprise-scale analytics solutions with Microsoft Fabric.' },
  { name: 'Microsoft Fabric Data Engineer Associate (DP-700)', category: 'Microsoft', vendor: 'Microsoft', description: 'Ingest, transform, secure, monitor, and optimize analytics data engineering solutions in Microsoft Fabric.' },
  { name: 'Microsoft 365 Certified: Endpoint Administrator Associate (MD-102)', category: 'Microsoft', vendor: 'Microsoft', description: 'Plan and manage Microsoft 365 endpoints with Intune, Windows Autopilot, identity, security, and application deployment.' },
  { name: 'Microsoft Certified: Identity and Access Administrator Associate (SC-300)', category: 'Microsoft', vendor: 'Microsoft', description: 'Design and operate identity and access management solutions using Microsoft Entra ID.' },
  { name: 'Microsoft Certified: Security Operations Analyst Associate (SC-200)', category: 'Cybersecurity', vendor: 'Microsoft', description: 'Investigate threats and manage security operations using Microsoft Sentinel and Microsoft Defender.' },
  { name: 'Microsoft Certified: Dynamics 365 Customer Service Functional Consultant Associate (MB-230)', category: 'Microsoft', vendor: 'Microsoft', description: 'Configure Dynamics 365 Customer Service case management, routing, knowledge, service-level processes, and analytics.' },
  { name: 'AWS Certified CloudOps Engineer - Associate (SOA-C03)', category: 'Cloud Computing', vendor: 'AWS', description: 'Deploy, operate, monitor, and maintain AWS workloads and cloud infrastructure.' },
  { name: 'AWS Certified Data Engineer - Associate (DEA-C01)', category: 'Cloud Computing', vendor: 'AWS', description: 'Design and operate data pipelines, data stores, and data processing solutions on AWS.' },
  { name: 'AWS Certified Developer - Associate (DVA-C03)', category: 'Cloud Computing', vendor: 'AWS', description: 'Develop, test, deploy, and debug cloud applications using AWS services and current developer workflows.' },
  { name: 'AWS Certified Solutions Architect - Professional (SAP-C02)', category: 'Cloud Computing', vendor: 'AWS', description: 'Design complex, resilient, secure, and cost-optimized systems on AWS.' },
  { name: 'Google Cloud Professional Data Engineer', category: 'Data and Analytics', vendor: 'Google Cloud', description: 'Design, build, deploy, and operate data processing systems and machine learning workflows on Google Cloud.' },
  { name: 'Google Cloud Professional Security Engineer', category: 'Cybersecurity', vendor: 'Google Cloud', description: 'Design and implement secure Google Cloud architectures, controls, monitoring, and incident response.' },
  { name: 'Google Cloud Associate Data Practitioner', category: 'Data and Analytics', vendor: 'Google Cloud', description: 'Build foundational data skills for working with data analysis, machine learning, and Google Cloud tools.' },
  { name: 'Oracle Database Foundations (1Z0-006)', category: 'Oracle', vendor: 'Oracle', description: 'Learn relational database concepts, SQL foundations, and core Oracle Database terminology.' },
  { name: 'Oracle Database 23ai SQL Associate (1Z0-171)', category: 'Oracle', vendor: 'Oracle', description: 'Develop SQL skills for querying and managing data in Oracle Database 23ai.' },
  { name: 'Oracle Database 23ai Administration Associate (1Z0-182)', category: 'Oracle', vendor: 'Oracle', description: 'Administer Oracle Database 23ai, covering installation, configuration, users, backup, and database operations.' },
  { name: 'Oracle Database Program with PL/SQL (1Z0-149)', category: 'Oracle', vendor: 'Oracle', description: 'Write and manage PL/SQL program units, procedures, functions, packages, and database triggers.' },
  { name: 'Oracle APEX Cloud Developer Professional (1Z0-770)', category: 'Oracle', vendor: 'Oracle', description: 'Build, secure, and deploy data-driven applications using Oracle APEX and Oracle Cloud Infrastructure.' },
  { name: 'Oracle Cloud Infrastructure Architect Associate', category: 'Oracle', vendor: 'Oracle', description: 'Design core OCI solutions using networking, compute, storage, identity, security, and governance services.' },
  { name: 'Oracle Fusion Cloud Financials Business Processes', category: 'Oracle', vendor: 'Oracle', description: 'Work with Oracle Fusion Cloud Financials processes for general ledger, payables, receivables, and reporting.' },
  { name: 'Oracle Fusion Cloud Human Capital Management', category: 'Oracle', vendor: 'Oracle', description: 'Explore Oracle Fusion Cloud HCM configuration and workforce processes across core HR, talent, and employee services.' },
  { name: 'Oracle Fusion Cloud Supply Chain Management', category: 'Oracle', vendor: 'Oracle', description: 'Understand supply chain planning, procurement, inventory, and order management workflows in Oracle Fusion Cloud.' },
  { name: 'Oracle Java SE 21 Developer Professional (1Z0-830)', category: 'Software Development', vendor: 'Oracle', description: 'Develop Java SE 21 applications using modern language features, APIs, and application design practices.' },
  { name: 'ISC2 Certified Cloud Security Professional (CCSP)', category: 'Cybersecurity', vendor: 'ISC2', description: 'Prepare for cloud security architecture, operations, governance, risk, and compliance domains.' },
  { name: 'CompTIA CySA+ Cybersecurity Analyst', category: 'Cybersecurity', vendor: 'CompTIA', description: 'Develop practical skills for threat detection, vulnerability management, security analytics, and incident response.' },
  { name: 'CompTIA PenTest+ Penetration Testing', category: 'Cybersecurity', vendor: 'CompTIA', description: 'Practice penetration testing planning, vulnerability analysis, exploitation, reporting, and remediation.' },
  { name: 'CompTIA Server+', category: 'Networking & Infrastructure', vendor: 'CompTIA', description: 'Build skills for server hardware, administration, storage, troubleshooting, and disaster recovery.' },
  { name: 'CompTIA Linux+ System Administration', category: 'Networking & Infrastructure', vendor: 'CompTIA', description: 'Develop Linux administration skills for configuration, security, automation, troubleshooting, and operations.' },
  { name: 'Cisco CCNA Cybersecurity', category: 'Cybersecurity', vendor: 'Cisco', description: 'Learn the tactical cybersecurity operations skills used to detect, analyze, and respond to threats.' },
  { name: 'Cisco CCNP Security', category: 'Cybersecurity', vendor: 'Cisco', description: 'Design, implement, and operate enterprise network security solutions across core security technologies.' },
  { name: 'Cisco CCNP Cybersecurity', category: 'Cybersecurity', vendor: 'Cisco', description: 'Develop professional-level skills for modern cybersecurity design, operations, and incident response.' },
  { name: 'Cisco CCIE Enterprise Infrastructure', category: 'Networking & Infrastructure', vendor: 'Cisco', description: 'Advance enterprise infrastructure skills across design, implementation, operations, and optimization.' },
  { name: 'Cisco CCIE Security', category: 'Cybersecurity', vendor: 'Cisco', description: 'Design, implement, operate, and optimize complex enterprise security solutions.' },
  { name: 'PMI Agile Certified Practitioner (PMI-ACP)', category: 'Project Management', vendor: 'PMI', description: 'Prepare for the PMI-ACP certification across agile principles and approaches including Scrum, Lean, and Kanban.' },
  { name: 'PMI Risk Management Professional (PMI-RMP)', category: 'Project Management', vendor: 'PMI', description: 'Develop project risk identification, analysis, response planning, and monitoring skills.' },
  { name: 'SAFe Scrum Master (SSM) Course', category: 'Project Management', vendor: 'Scaled Agile', description: 'Learn Scrum Master responsibilities and team facilitation in a scaled agile environment.' },
  { name: 'Primavera P6 Professional Project Planning and Control', category: 'Project Management', vendor: 'Oracle', description: 'Plan, schedule, resource-load, and monitor projects with Oracle Primavera P6 Professional.' },
  { name: 'ServiceNow IT Service Management Implementation', category: 'IT Service Management', vendor: 'ServiceNow', description: 'Configure service catalog, incident, problem, change, and request workflows on the ServiceNow platform.' },
  { name: 'Site Reliability Engineering Foundations', category: 'IT Service Management', vendor: 'Other', description: 'Apply service-level objectives, reliability practices, observability, incident response, and toil reduction.' },
  { name: 'VeriSM Foundation', category: 'IT Service Management', vendor: 'VeriSM', description: 'Explore the VeriSM management approach for digital services, governance, and service management practices.' },
  { name: 'Red Hat Enterprise Linux Automation with Ansible', category: 'Networking & Infrastructure', vendor: 'Red Hat', description: 'Automate Linux administration and configuration management with Ansible playbooks and roles.' },
  { name: 'VMware Cloud Foundation Administration', category: 'Cloud Computing', vendor: 'VMware', description: 'Operate a VMware Cloud Foundation environment, including lifecycle, workload domains, and core infrastructure services.' },
  { name: 'Snowflake SnowPro Core Certification Preparation', category: 'Data and Analytics', vendor: 'Snowflake', description: 'Prepare for SnowPro Core with Snowflake architecture, data loading, transformations, performance, and governance.' },
  { name: 'Databricks Certified Data Engineer Associate', category: 'Data and Analytics', vendor: 'Databricks', description: 'Build data engineering pipelines with the Databricks Lakehouse Platform, Spark, and Delta Lake.' },
  { name: 'Tableau Certified Data Analyst Preparation', category: 'Data and Analytics', vendor: 'Tableau', description: 'Prepare, analyze, and visualize data in Tableau, including dashboards and data connections.' },
  { name: 'Data Engineering with Apache Spark', category: 'Data and Analytics', vendor: 'Apache', description: 'Build scalable data processing pipelines with Apache Spark, SQL, and distributed data concepts.' },
  { name: 'SAP S/4HANA Business Processes and Navigation', category: 'Other Technologies', vendor: 'SAP', description: 'Understand SAP S/4HANA navigation, enterprise structure, and core business process flows.' },
  { name: 'Salesforce Certified Platform App Builder Preparation', category: 'Other Technologies', vendor: 'Salesforce', description: 'Design and configure declarative applications on Salesforce using data models, automation, and user interfaces.' },
  { name: 'Blockchain and Smart Contract Development with Solidity', category: 'Software Development', vendor: 'Ethereum', description: 'Learn blockchain fundamentals and build, test, and deploy smart contracts with Solidity.' }
);

function brochureForCourse(course) {
  return brochureByVendor[course.vendor] || brochureByVendor.Default;
}

function slugify(value) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

function coursePageFor(course) {
  return `courses/${slugify(course.name)}.html`;
}

const coursesContainer = document.getElementById('coursesContainer');
const categoryButtons = document.querySelectorAll('.category-btn');
const courseSearch = document.getElementById('courseSearch');
const modal = document.getElementById('courseModal');
const modalClose = document.getElementById('modalClose');
const modalCategory = document.getElementById('modalCategory');
const modalTitle = document.getElementById('modalTitle');
const modalDescription = document.getElementById('modalDescription');
const modalVendor = document.getElementById('modalVendor');
const modalBrochure = document.getElementById('modalBrochure');
const modalCoursePage = document.getElementById('modalCoursePage');

function openModal(course) {
  if (!modal) return;
  modalCategory.textContent = course.category;
  modalTitle.textContent = course.name;
  modalVendor.textContent = `Vendor: ${course.vendor}`;
  modalDescription.textContent = `${course.description} Total training duration: 32-40 hours.`;
  modalBrochure.href = brochureForCourse(course);
  modalBrochure.setAttribute('download', `${course.name.replace(/[^a-z0-9]/gi, '-').toLowerCase()}-brochure.pdf`);
  if (modalCoursePage) modalCoursePage.href = coursePageFor(course);
  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
}

function closeModal() {
  if (!modal) return;
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
}

let activeCategory = 'all';
let searchQuery = '';

function renderCourses(filter = activeCategory) {
  if (!coursesContainer) return;

  activeCategory = filter;
  const normalizedQuery = searchQuery.trim().toLowerCase();
  const byCategory = filter === 'all'
    ? courseCatalog
    : courseCatalog.filter((course) => course.category === filter);
  const filtered = byCategory.filter((course) => {
    if (!normalizedQuery) return true;
    return (
      course.name.toLowerCase().includes(normalizedQuery) ||
      course.vendor.toLowerCase().includes(normalizedQuery) ||
      course.category.toLowerCase().includes(normalizedQuery)
    );
  });

  coursesContainer.innerHTML = filtered
    .map((course) => `
      <article class="course-item">
        <div>
          <h3>${course.name}</h3>
          <p class="course-meta">${course.vendor} | ${course.category.toUpperCase()}</p>
        </div>
        <div class="course-item-actions">
          <button class="view-btn" data-course-name="${course.name.replace(/"/g, '&quot;')}">View Details</button>
          <a class="view-btn" href="${coursePageFor(course)}">Course Page</a>
        </div>
      </article>
    `)
    .join('');

  const detailButtons = coursesContainer.querySelectorAll('[data-course-name]');
  detailButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const selected = courseCatalog.find((course) => course.name === button.dataset.courseName);
      if (selected) openModal(selected);
    });
  });
}

if (coursesContainer) {
  renderCourses('all');
}

if (categoryButtons.length) {
  categoryButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const selected = button.dataset.filter;
      categoryButtons.forEach((btn) => btn.classList.remove('active'));
      button.classList.add('active');
      renderCourses(selected);
    });
  });
}

if (courseSearch) {
  const params = new URLSearchParams(window.location.search);
  const qParam = params.get('q');
  if (qParam) {
    courseSearch.value = qParam;
    searchQuery = qParam;
    renderCourses(activeCategory);
  }

  courseSearch.addEventListener('input', () => {
    searchQuery = courseSearch.value;
    renderCourses(activeCategory);
  });
}

if (modalClose) {
  modalClose.addEventListener('click', closeModal);
}

if (modal) {
  modal.addEventListener('click', (event) => {
    if (event.target === modal) closeModal();
  });
}

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') closeModal();
});

const forms = document.querySelectorAll('[data-enroll-form], [data-custom-course-form]');
forms.forEach((form) => {
  const message = form.querySelector('[data-form-message]');
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const data = new FormData(form);
    const name = data.get('name') || 'there';
    if (message) message.textContent = `Thank you ${name}. We received your request and will contact you shortly.`;
    form.reset();
  });
});

