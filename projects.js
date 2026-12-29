'use strict';

const topics = ['All', 'AI & agents', 'ERP & apps', 'Data engineering', 'ML & research', 'Utilities & coursework', 'Empty'];
const projects = [
  { repo: 'customer-support', title: 'ERP Support Copilot', topic: 1, description: 'A support assistant with hierarchical Markdown chunking, vector retrieval, cited answers, and read-only access to tenant data.', stack: ['Django REST Framework', 'Next.js', 'RAG'], featured: 1, icon: '▤' },
  { repo: 'Banking_chatbot', title: 'Securities Chatbot & CRM', topic: 1, description: 'A multilingual support chatbot that answers FAQs with retrieval, qualifies leads through conversation, and provides a staff copilot.', stack: ['FastAPI', 'LangGraph', 'Next.js'], featured: 2, icon: '◈' },
  { repo: 'Enterprise-RAG-system-', title: 'Enterprise RAG System', topic: 1, description: 'A locally runnable retrieval application with a FastAPI backend, Streamlit interface, and Ollama model serving.', stack: ['FastAPI', 'Streamlit', 'Ollama'], featured: 3, icon: '▦' },
  { repo: 'personalized-llm', title: 'Local AI Chatbot', topic: 4, description: 'A local chatbot project exploring retrieval and knowledge distillation, with support for ingesting files, URLs, and text.', stack: ['Ollama', 'RAG', 'Distillation'], featured: 4, icon: '⌘' },
  { repo: 'ELT_large_db-ranking', title: 'Database Table Intelligence', topic: 3, description: 'Inspects schemas, infers table relationships, and ranks tables for analytics readiness. Includes generic and Snowflake implementations.', stack: ['Python', 'Snowflake', 'ELT'], featured: 5, icon: '▥' },
  { repo: 'Optimization_Methods_logistics', title: 'FMCG Logistics Optimization', topic: 4, description: 'Models delivery routes across 75 Sri Lankan locations using multiple depots, a mixed fleet, and delivery time windows.', stack: ['Vehicle routing', 'Optimization', 'Python'], featured: 6, icon: '◎' },
  { repo: 'Test-samples', title: 'Applied AI Engineering Samples', topic: 1, description: 'Examples of cited RAG, structured outputs, evaluation, local inference, tracing, and human approval.' },
  { repo: 'databricks-and-dbt-', title: 'dbt & Databricks E-commerce Project', topic: 3, description: 'A reference e-commerce analytics pipeline for orders, customers, products, and line items.' },
  { repo: 'jewelry-notes', title: 'Jewelry BI Notes', topic: 2, description: 'Django jewelry business-intelligence files and an HTML reference page.' },
  { repo: 'joboro-classifier', title: 'Joboro Query Classifier', topic: 4, description: 'A SetFit text classifier with model artifacts and a query-routing script.' },
  { repo: 'erp_fist', title: 'Jewelry Analytics Backend', topic: 2, description: 'Django analytics endpoints for forecasting, anomalies, recommendations, customer insights, and pricing.' },
  { repo: 'business-analytics', title: 'Business Analytics Chatbot', topic: 3, description: 'A Django chatbot that translates business questions into database lookups and returns summaries and charts.' },
  { repo: 'deepagent', title: 'Deep Agent Experiments', topic: 1, description: 'Multiple agent implementations and a studio source directory.' },
  { repo: 'joboro-chatbot', title: 'Joboro SLM Chatbot', topic: 1, description: 'A local chat interface for a fine-tuned DistilGPT-2 model with conversation history.' },
  { repo: 'slm-', title: 'Joboro Model Distillation', topic: 4, description: 'A dataset generation script, Colab distillation notebook, and Joboro model artifacts.' },
  { repo: 'pint-earner', title: 'Pinbot Prototype', topic: 2, description: 'A Django project with a Pinbot application and core module.' },
  { repo: 'Spec-competence-checker-', title: 'Specification Completeness Checker', topic: 1, description: 'An AI-assisted review tool for checking specifications before engineering review.' },
  { repo: 'test-project', title: 'AI Prompt & RAG Management', topic: 1, description: 'A prompt and retrieval management project with backend, frontend, Excel, and Docker Compose files.' },
  { repo: 'webinar', title: 'Webinar Materials', topic: 5, description: 'Supporting files for an AI-native DevOps webinar.' },
  { repo: 'dat_jewelry', title: 'Jewelry Pricing & Analytics', topic: 2, description: 'A jewelry analytics project with a Django app, ML code, UI, and a pricing feature specification.' },
  { repo: 'erp_ai', title: 'ERP Data Mining & Warehouse', topic: 3, description: 'A Django and MySQL data-warehouse module for ERP data, with ETL commands and mining engines.' },
  { repo: 'erp', title: 'ERP Experiments', topic: 2, description: 'ERP project files organized into working and archive directories.' },
  { repo: 'business_insites2', title: 'BizInsights v2', topic: 2, description: 'An AI business knowledge portal with agent modules, templates, and an MCP server.' },
  { repo: 'business_insites', title: 'BizInsights', topic: 2, description: 'An AI business knowledge portal with a browser interface and MCP server.' },
  { repo: 'mcp_chatbot_erp', title: 'ERP Knowledge Portal', topic: 2, description: 'An ERP portal with GPT integration, an MCP server, and a database migration script.' },
  { repo: 'PAI-Cheet-Sheet', title: 'PAI Cheat Sheet', topic: 5, description: 'A standalone HTML reference sheet.' },
  { repo: 'AI_Coursework', title: 'AI Coursework', topic: 5, description: 'A Python reference script for AI coursework.' },
  { repo: 'Remote-Agent---Telegram-bot', title: 'Remote Agent Telegram Bot', topic: 5, description: 'A Telegram administration prototype with user authorization and command approval.' },
  { repo: 'hotl-node-system', title: 'Human-on-the-Loop for Node.js', topic: 1, description: 'An agent orchestration prototype with autonomy and intervention controls.' },
  { repo: 'hotl-django', title: 'Human-on-the-Loop for Django', topic: 1, description: 'A Django prototype for supervising agent workflows.' },
  { repo: 'hitl-django', title: 'Human-in-the-Loop for Django', topic: 1, description: 'A Django prototype for workflows that incorporate human decisions.' },
  { repo: 'MS26_FML_Assignement1', title: 'Classical Mudra Classification', topic: 4, description: 'Coursework combining gesture datasets and comparing random forests and support vector machines.' },
  { repo: 'streamlit-example', title: 'Streamlit Example', topic: 5, description: 'A starter app for trying Streamlit hosting.' },
  { repo: 'crick-viz', title: 'crick-viz', topic: 6 },
  { repo: 'llm-', title: 'llm-', topic: 6 },
  { repo: 'distilled-model-with-rag-', title: 'distilled-model-with-rag-', topic: 6 },
  { repo: 'autoloops', title: 'autoloops', topic: 6 },
  { repo: 'ML-Assignement_SLIIT_MS26', title: 'ML-Assignement_SLIIT_MS26', topic: 6 },
  { repo: 'reactp1', title: 'reactp1', topic: 6 },
];

function element(tag, className, value) {
  const result = document.createElement(tag);
  if (className) result.className = className;
  if (value) result.textContent = value;
  return result;
}

function repositoryLink(project, label, className) {
  const link = element('a', className, label + ' ');
  link.href = 'https://github.com/thushanthiga/' + encodeURIComponent(project.repo);
  const arrow = element('span', '', '↗');
  arrow.setAttribute('aria-hidden', 'true');
  link.append(arrow);
  return link;
}

function productLink(project) {
  const link = element('a', 'card-link', project.productLabel + ' ');
  link.href = project.productUrl;
  const arrow = element('span', '', '↗');
  arrow.setAttribute('aria-hidden', 'true');
  link.append(arrow);
  return link;
}

function demoLink(project) {
  const link = element('a', 'tour-launch', 'Try the demo →');
  link.href = project.demoUrl;
  link.setAttribute('aria-label', 'Try the ' + project.title + ' demo');
  return link;
}

const tour = document.getElementById('tour');
const tourTitle = document.getElementById('tour-title');
const tourKind = document.getElementById('tour-kind');
const tourSteps = document.getElementById('tour-steps');
const tourStage = document.getElementById('tour-stage');
const tourSource = document.getElementById('tour-source');
const tourControls = document.getElementById('tour-controls');
const tourBack = document.getElementById('tour-back');
const tourNext = document.getElementById('tour-next');
const tourPlay = document.getElementById('tour-play');
const motionPreference = matchMedia('(prefers-reduced-motion: reduce)');
let activeSteps = [];
let activeStep = 0;
let playback = null;

function stopPlayback() {
  clearTimeout(playback);
  playback = null;
  tourPlay.textContent = 'Play tour';
  tour.classList.remove('is-playing');
}

function showStep(index) {
  activeStep = index;
  const [title, description] = activeSteps[index];
  const step = element('div', 'tour-step-copy');
  step.append(
    element('p', 'tour-step-count', 'Step ' + (index + 1) + ' of ' + activeSteps.length),
    element('h3', '', title),
    element('p', 'tour-explanation', description),
  );
  tourStage.replaceChildren(step);
  [...tourSteps.children].forEach((item, stepIndex) => {
    const button = item.firstElementChild;
    if (stepIndex === index) button.setAttribute('aria-current', 'step');
    else button.removeAttribute('aria-current');
    item.classList.toggle('completed', stepIndex < index);
  });
  tourBack.disabled = index === 0;
  const lastStep = index === activeSteps.length - 1;
  tourNext.firstChild.textContent = lastStep ? 'Replay ' : 'Next step ';
  if (lastStep) stopPlayback();
}

function scheduleNextStep() {
  playback = setTimeout(() => {
    showStep(activeStep + 1);
    if (playback !== null) scheduleNextStep();
  }, 6500);
}

function openTour(project) {
  stopPlayback();
  activeSteps = projectTours[project.repo || project.key] || [];
  tourTitle.textContent = project.title;
  tourKind.textContent = project.role || (project.repo ? 'Project tour' : 'Professional project overview');
  tourSource.replaceChildren();
  if (project.repo) tourSource.append(repositoryLink(project, 'View source on GitHub', 'card-link'));
  if (project.demoUrl) tourSource.append(demoLink(project));
  else if (project.productUrl) tourSource.append(productLink(project));
  tourControls.hidden = activeSteps.length < 2;
  tourSteps.hidden = !activeSteps.length;
  tourSteps.replaceChildren();
  for (const [index, [title]] of activeSteps.entries()) {
    const item = element('li');
    const step = element('button', 'tour-step-button');
    step.type = 'button';
    const number = element('span', 'tour-step-number', String(index + 1).padStart(2, '0'));
    number.setAttribute('aria-hidden', 'true');
    step.append(number, element('span', '', title));
    step.addEventListener('click', () => {
      stopPlayback();
      showStep(index);
    });
    item.append(step);
    tourSteps.append(item);
  }
  if (activeSteps.length) showStep(0);
  else {
    const empty = element('div', 'tour-step-copy');
    empty.append(
      element('h3', '', 'Empty public repository'),
      element('p', 'tour-explanation', 'GitHub lists this repository without files or documentation. A project workflow isn’t available from the public source.'),
    );
    tourStage.replaceChildren(empty);
  }
  tourPlay.hidden = motionPreference.matches;
  tour.showModal();
}

function tourButton(project, label, className) {
  const button = element('button', className, label + ' ');
  button.type = 'button';
  if (label !== project.title) button.setAttribute('aria-label', label + ' for ' + project.title);
  const arrow = element('span', '', '→');
  arrow.setAttribute('aria-hidden', 'true');
  button.append(arrow);
  button.addEventListener('click', () => openTour(project));
  return button;
}

tourBack.addEventListener('click', () => {
  stopPlayback();
  showStep(activeStep - 1);
});
tourNext.addEventListener('click', () => {
  stopPlayback();
  showStep((activeStep + 1) % activeSteps.length);
});
tourPlay.addEventListener('click', () => {
  if (playback !== null) {
    stopPlayback();
    return;
  }
  if (activeStep === activeSteps.length - 1) showStep(0);
  tourPlay.textContent = 'Pause tour';
  tour.classList.add('is-playing');
  scheduleNextStep();
});
tour.addEventListener('close', stopPlayback);
motionPreference.addEventListener('change', () => {
  tourPlay.hidden = motionPreference.matches;
  if (motionPreference.matches) stopPlayback();
});

const professionalProjects = [
  { key: 'joboro-ai', title: 'Joboro AI', icon: '⌘', role: 'AI Lead · Apptimus Tech',
    description: 'I led the AI work for Joboro, a live applicant tracking platform that helps hiring teams screen, interview, and shortlist candidates.',
    stack: ['AI agents', 'Applicant tracking', 'Conversational AI'],
    productUrl: 'https://joboro.ai/', productLabel: 'Visit Joboro AI' },
  { key: 'dashboard-studio', title: 'Dashboard Studio', icon: '▥', role: 'Sole project owner · Apptimus Tech',
    description: 'I built and delivered this visual dashboard project end to end. Try the interactive preview with sample data.',
    stack: ['Visual dashboards'],
    demoUrl: 'dashboard-demo.html',
    productUrl: 'https://web-gen-ai.apptimus.lk/dashboards/7f035194-df6c-4dff-8664-37b7a7b93f4a',
    productLabel: 'Open dashboard (sign-in required)' },
  { key: 'recruitment', title: 'Multi-Agent Recruitment System', icon: '⌘',
    description: 'An orchestrated agent workflow for candidate sourcing, CV screening, and automated shortlisting.',
    stack: ['LangGraph', 'CrewAI', 'LLMs'] },
  { key: 'legal-assistant', title: 'LegalMind AI', icon: '▤',
    description: 'An on-premises legal assistant for research, drafting, and question answering over confidential documents.',
    stack: ['FastAPI', 'LangChain', 'Ollama', 'ChromaDB'] },
  { key: 'support-assistant', title: '24/7 AI Customer Support Assistant', icon: '◈',
    description: 'A conversation-based support assistant that retrieves enterprise knowledge to answer recurring ERP and business-data questions.',
    stack: ['Python', 'LLMs', 'RAG'] },
  { key: 'interview-platform', title: 'Real-Time AI Interview Platform', icon: '◎',
    description: 'Conversational processing and evaluation workflows for real-time interview assessment.',
    stack: ['Python', 'LLMs', 'Conversational AI'] },
  { key: 'business-intelligence', title: 'AI Business Intelligence Platform', icon: '▦',
    description: 'An analytics platform combining ETL, APIs, and machine learning for customer and demand insights.',
    stack: ['Python', 'Django REST Framework', 'PostgreSQL', 'React'] },
  { key: 'erp-warehouse', title: 'ERP Analytics & Data Warehouse', icon: '▥',
    description: 'An incremental ERP-to-ClickHouse pipeline with analytics and REST APIs for reporting, forecasting, and recommendations.',
    stack: ['Python', 'ClickHouse', 'dbt', 'FastAPI'] },
];

function projectCard(project) {
  const card = element('article', 'card');
  const illustrations = {
    'joboro-ai': 'agents',
    'dashboard-studio': 'charts',
    recruitment: 'agents',
    'legal-assistant': 'retrieval',
    'support-assistant': 'conversation',
    'interview-platform': 'conversation',
    'business-intelligence': 'charts',
    'erp-warehouse': 'retrieval',
  };
  const visual = project.key ? element('div', 'card-cover card-cover-' + illustrations[project.key]) :
    element('div', 'card-icon', project.icon);
  visual.setAttribute('aria-hidden', 'true');
  if (project.key) card.id = project.key;
  const tags = element('ul', 'tags');
  for (const name of project.stack) tags.append(element('li', '', name));
  const actions = element('div', 'card-actions');
  if (project.demoUrl) actions.append(demoLink(project));
  actions.append(tourButton(project, 'Take the tour', project.demoUrl ? 'tour-control' : 'tour-launch'));
  if (project.repo) {
    const link = repositoryLink(project, 'View repository', 'card-link');
    link.setAttribute('aria-label', 'View ' + project.title + ' repository on GitHub');
    actions.append(link);
  }
  if (project.productUrl) actions.append(productLink(project));
  card.append(visual, element('h3', '', project.title));
  if (project.role) card.append(element('p', 'project-role', project.role));
  card.append(element('p', '', project.description), tags, actions);
  return card;
}

document.getElementById('professional-projects').append(...professionalProjects.map(projectCard));
const featuredProjects = projects.filter(project => project.featured).sort((a, b) => a.featured - b.featured);
document.getElementById('featured').append(...featuredProjects.map(projectCard));

const search = document.getElementById('search');
const count = document.getElementById('count');
const filters = document.getElementById('filters');
const archive = document.getElementById('archive-list');
let selectedTopic = 0;

function renderArchive() {
  const query = search.value.trim().toLowerCase();
  const results = projects.filter(project => {
    const text = [project.repo, project.title, project.description, topics[project.topic], ...(project.stack || [])].join(' ').toLowerCase();
    return (!selectedTopic || project.topic === selectedTopic) && text.includes(query);
  });
  count.textContent = results.length + ' of ' + projects.length + ' repositories';
  archive.replaceChildren();
  if (!results.length) {
    archive.append(element('p', 'empty-result', 'No repositories match your search.'));
    return;
  }
  for (const project of results) {
    const row = element('article', 'repo');
    const heading = element('h3');
    heading.append(repositoryLink(project, project.title, 'repo-link'));
    const body = element('div', 'repo-body');
    body.append(heading, element('p', '', project.description || 'GitHub shows an empty repository.'));
    const meta = element('div', 'repo-meta');
    meta.append(
      element('span', 'topic', topics[project.topic]),
      tourButton(project, project.topic === 6 ? 'Status' : 'Tour', 'repo-tour'),
    );
    row.append(body, meta);
    archive.append(row);
  }
}

topics.forEach((topic, index) => {
  const button = element('button', '', topic);
  button.type = 'button';
  button.setAttribute('aria-pressed', String(index === selectedTopic));
  button.addEventListener('click', () => {
    filters.children[selectedTopic].setAttribute('aria-pressed', 'false');
    selectedTopic = index;
    button.setAttribute('aria-pressed', 'true');
    renderArchive();
  });
  filters.append(button);
});
search.addEventListener('input', renderArchive);
renderArchive();
