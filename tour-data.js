'use strict';

const projectTours = {
  'customer-support': [
    ['Publish knowledge', 'Upload and activate a Markdown knowledge document. The Django backend splits it by heading and retains the section hierarchy.'],
    ['Retrieve context', 'Embed the user’s question and rank chunks from the active document by semantic similarity. Send the most relevant sections to the assistant.'],
    ['Check live records', 'For questions that depend on current ERP records, the assistant can use validated, read-only tools scoped to the tenant.'],
    ['Show the evidence', 'The Next.js chat displays the answer. The reference drawer shows which Markdown sections were retrieved and their similarity scores.'],
  ],
  Banking_chatbot: [
    ['Start a chat', 'The chat widget asks for a mobile number before opening the conversation. The processing flow masks personal information before routing the message.'],
    ['Route the request', 'LangGraph uses intent routing to send questions to the relevant path. Retrieval supplies reference material for FAQ answers.'],
    ['Qualify a lead', 'For investment inquiries, the conversation gathers details such as the investor type, objective, and expected amount. A form lets the user review and submit them.'],
    ['Support staff', 'The admin dashboard brings lead records and conversations together. Staff can use a separate copilot within the CRM.'],
  ],
  'Enterprise-RAG-system-': [
    ['Start local services', 'The run script brings up Ollama, the FastAPI backend, and the Streamlit interface.'],
    ['Ask a question', 'Streamlit provides the interface for sending a question to the backend.'],
    ['Retrieve and generate', 'The backend combines retrieved material with the question and uses the local Ollama model to produce an answer.'],
  ],
  'personalized-llm': [
    ['Add source material', 'Load a file, URL, or pasted text into the chat interface and select a collection for the conversation.'],
    ['Chat with a local model', 'Choose a model served by Ollama. The retrieval workflow supplies relevant collection content when generating a response.'],
    ['Create training examples', 'An optional distillation workflow generates synthetic question-and-answer pairs from source material for fine-tuning.'],
    ['Package the model', 'Merge the LoRA adapter, convert the model to GGUF, and load it into Ollama for local use.'],
  ],
  'ELT_large_db-ranking': [
    ['Inspect the schema', 'The generic and Snowflake implementations gather metadata about tables and columns in a source database.'],
    ['Infer relationships', 'The analysis uses the schema to infer which tables are connected and score their readiness for analytics.'],
    ['Plan downstream ELT', 'The tools produce ranking reports and metadata catalogs to help choose which tables to bring into an analytics pipeline.'],
  ],
  Optimization_Methods_logistics: [
    ['Model the network', 'Start with five regional distribution hubs and seventy destinations across Sri Lanka.'],
    ['Apply delivery constraints', 'Represent vehicle capacities, the depot assigned to each route, and customer delivery time windows.'],
    ['Compare routing methods', 'The project separates an exact mathematical formulation from a metaheuristic approach to the routing problem.'],
    ['Inspect the routes', 'The repository includes route maps and a dashboard for exploring the optimization outputs.'],
  ],
  'Test-samples': [
    ['Start with an application pattern', 'The samples cover API wrappers, token cost estimation, and structured model outputs.'],
    ['Add retrieval and review', 'Separate examples show a cited RAG assistant and a workflow with a human approval step.'],
    ['Check operational behavior', 'The collection also includes examples for evaluation, local inference, guardrails, and deployment tracing.'],
  ],
  'databricks-and-dbt-': [
    ['Land commerce records', 'The reference project begins with data for orders, customers, products, and line items.'],
    ['Transform with dbt', 'The Databricks models organize transformations across medallion layers from source data toward analytics-ready outputs.'],
    ['Check and deliver models', 'The repository includes dbt tests, snapshots, and CI workflow files for the analytics pipeline.'],
  ],
  'jewelry-notes': [
    ['Explore the data component', 'The Django BI app contains an ETL module, which is the entry point for understanding how this project handles jewelry data.'],
    ['Follow the web layer', 'The app’s routes, views, and templates are the entry points for its browser interface. An HTML reference page is also included.'],
  ],
  'joboro-classifier': [
    ['Read the query', 'The route_query.py script is the entry point for sending text through the classifier.'],
    ['Classify the text', 'The saved SetFit model uses a sentence-transformers encoder and classification head for prediction.'],
    ['Use the predicted label', 'The predicted text category is the output used by the query-routing script.'],
  ],
  erp_fist: [
    ['Read ERP data', 'The Django backend reads from the live ERP database through a dedicated connection.'],
    ['Refresh analytics', 'A separate refresh pipeline can run on a schedule outside the Django web process.'],
    ['Serve the sidebar', 'The API exposes overview, reports, recommendations, forecasting, anomalies, customer, and pricing endpoints for the prototype.'],
  ],
  'business-analytics': [
    ['Accept the question', 'A Django controller receives the chat message and sends it through intent routing.'],
    ['Build a query plan', 'The architecture uses an MCP server and a hybrid query engine to translate the request into targeted database lookups.'],
    ['Return usable results', 'The controller summarizes the data and returns a JSON payload for charts and message blocks.'],
  ],
  deepagent: [
    ['Open the runner', 'The repository includes several entry points, such as main.py and app_v3.py, alongside agent source directories.'],
    ['Explore a variant', 'The deep_agent_v2 folder has its own application entry point and source directory.'],
    ['Find the studio', 'The deep_smart_studio source directory is a separate part of the public codebase.'],
  ],
  'joboro-chatbot': [
    ['Load the model', 'The inference module loads a local fine-tuned DistilGPT-2 model using the project configuration.'],
    ['Generate a reply', 'The chatbot interface sends the user’s input to the inference module and displays the response.'],
    ['Keep conversation history', 'The app persists the conversation in a local JSON history file.'],
  ],
  'slm-': [
    ['Prepare training data', 'The dataset generation script creates question-and-answer examples. A Joboro Q&A dataset is included in JSONL format.'],
    ['Run the distillation notebook', 'The Colab notebook contains the second phase of the small-model training workflow.'],
    ['Find model outputs', 'The result directory contains the Joboro SLM artifacts.'],
  ],
  'pint-earner': [
    ['Open the Django project', 'The manage.py entry point and pinbot configuration define the application shell.'],
    ['Trace the web request', 'The core app contains URLs, views, forms, and templates that expose the browser interface.'],
    ['Explore persistence and tasks', 'Models and migrations define the data layer. Separate services and a tasks module hold supporting logic.'],
  ],
  'Spec-competence-checker-': [
    ['Submit a specification', 'The SpecCheck app includes a sample Markdown specification for trying the completeness review.'],
    ['Check for gaps', 'The app uses a configured AI model to review the specification for completeness before engineering review.'],
    ['Share the report', 'The project includes a report directory and documents an optional Slack integration for posting analysis reports.'],
  ],
  'test-project': [
    ['Open the workspace', 'The project brings a frontend, desktop runtime, and Excel files together around prompt and retrieval management.'],
    ['Process backend tasks', 'The documented architecture distinguishes the backend API, asynchronous processing, and messaging components.'],
    ['Connect prompts and retrieval', 'The AI layer describes orchestration, embeddings, and a vector database. Docker Compose defines the local services.'],
  ],
  webinar: [
    ['Collect cloud signals', 'The documented observation module collects signals from Cloud Logging, Monitoring, Trace, and Pub/Sub.'],
    ['Detect and store incidents', 'The observation milestone includes incident detection, event routing, and BigQuery storage.'],
    ['Explore the roadmap', 'The webinar architecture describes how future analysis, decisions, and remediation fit into the broader feedback loop.'],
  ],
  dat_jewelry: [
    ['Read the feature spec', 'Start with the AI pricing feature specification and analytics flow notes to see the intended decisions and data inputs.'],
    ['Explore analysis code', 'The repository separates the Django application, ML code, and supporting scripts.'],
    ['Connect the interface', 'The UI directory and API endpoint reference show where the analytics are exposed to the application.'],
  ],
  erp_ai: [
    ['Map existing ERP tables', 'Django models map to the existing MySQL schema using unmanaged tables.'],
    ['Populate the warehouse', 'ETL commands move operational ERP data into a separate structure for analysis.'],
    ['Run mining and serve results', 'Mining engines and API endpoints expose analysis through the ERP AI module.'],
  ],
  erp: [
    ['Open the working project', 'The st directory contains a Python entry point called erp.py and its dependency list.'],
    ['Explore earlier work', 'The repository keeps additional material in an archive directory outside the working project.'],
  ],
  business_insites2: [
    ['Ask about the business', 'The portal accepts a plain-language question from the browser interface.'],
    ['Use agent and data tools', 'Agent modules support the workflow. The documented SQL tools restrict access to SELECT queries.'],
    ['Return an insight', 'The interface supports business visualizations. An optional MCP server exposes tools to compatible clients.'],
  ],
  business_insites: [
    ['Open the knowledge portal', 'The app entry point and templates provide the browser interface for business questions.'],
    ['Look up business data', 'The documented workflow uses read-only queries to retrieve the information needed to answer.'],
    ['Explore MCP integration', 'The repository includes a separate MCP server and client configuration for exposing the portal’s tools.'],
  ],
  mcp_chatbot_erp: [
    ['Open the knowledge portal', 'The portal server provides a browser interface backed by the project’s database configuration.'],
    ['Connect the assistant', 'The documented GPT integration and standalone MCP server provide entry points for working with ERP data.'],
    ['Move data between environments', 'A migration script supports moving the portal data from SQLite to MySQL.'],
  ],
  'PAI-Cheet-Sheet': [
    ['Open the reference', 'The repository contains a standalone HTML cheat sheet that can be viewed directly in a browser.'],
  ],
  AI_Coursework: [
    ['Read the study material', 'The public repository contains a Python cheat-sheet script for revisiting coursework concepts.'],
  ],
  'Remote-Agent---Telegram-bot': [
    ['Verify the sender', 'The prototype checks that the Telegram sender is authorized before processing an administrative request.'],
    ['Ask for approval', 'A command approval step gives the user control before an approved request is handed to the local agent.'],
    ['Return status to Telegram', 'The Telegram interface is the operator’s entry point for interacting with the agent and reviewing its response.'],
  ],
  'hotl-node-system': [
    ['Configure autonomy', 'The Node.js prototype lets an operator adjust autonomy controls for agent work.'],
    ['Orchestrate the agents', 'The orchestrator coordinates tasks that agents can run under the configured controls.'],
    ['Intervene when needed', 'The interface gives a human supervisor a way to review activity and intervene on exceptions.'],
  ],
  'hotl-django': [
    ['Run a workflow', 'The Django prototype supports agent execution under human-on-the-loop supervision.'],
    ['Monitor execution', 'The documented monitoring feature gives a supervisor a way to follow the workflow as agents run.'],
  ],
  'hitl-django': [
    ['Open a workflow', 'The Django project is a prototype for workflows that include a human decision.'],
    ['Review at a checkpoint', 'A human-in-the-loop checkpoint is where the reviewer provides input before the workflow can continue.'],
  ],
  MS26_FML_Assignement1: [
    ['Combine gesture datasets', 'Collect mudra images from multiple sources and align class names across datasets.'],
    ['Prepare features', 'Preprocess the images and extract features for classical machine-learning models.'],
    ['Compare classifiers', 'Train and evaluate random forest and support vector machine approaches to gesture recognition.'],
  ],
  'streamlit-example': [
    ['Read the starter app', 'This reference repository includes a small Streamlit script and its Python requirements.'],
    ['Try hosting the example', 'The sample is designed as a minimal project for exploring Streamlit hosting.'],
  ],
  'joboro-ai': [
    ['Lead the AI work', 'I led the AI work at Apptimus Tech for Joboro, a live applicant tracking platform for hiring teams.'],
    ['Screen and interview', 'Hiring teams can use Joboro’s AI-assisted screening and interviews to assess candidates as they move through the hiring pipeline.'],
    ['Review the shortlist', 'The platform helps recruiters review assessments and identify candidates to advance to later interviews.'],
  ],
  'dashboard-studio': [
    ['Own the project end to end', 'I handled the full Dashboard Studio project independently at Apptimus Tech.'],
    ['Deliver a visual dashboard', 'The result is a dashboard in the live Dashboard Studio application. Use the dashboard link to open it with an authorized account.'],
  ],
  recruitment: [
    ['Source candidates', 'The recruitment workflow uses specialized agents to handle different stages, starting with candidate sourcing.'],
    ['Screen CVs', 'The workflow applies structured prompts and orchestration logic to keep screening consistent across candidate profiles.'],
    ['Build a shortlist', 'LangGraph and CrewAI coordinate the stages through to automated shortlisting.'],
  ],
  'legal-assistant': [
    ['Retrieve legal documents', 'The FastAPI and LangChain application uses a retrieval workflow with ChromaDB to find relevant legal material.'],
    ['Work with the retrieved context', 'The assistant supports legal research, document analysis, question answering, and drafting.'],
    ['Generate responses on premises', 'Ollama runs inference locally so confidential client information can stay within the organization’s infrastructure.'],
  ],
  'support-assistant': [
    ['Receive an ERP question', 'Users ask recurring questions about ERP workflows or business data in a conversational interface.'],
    ['Retrieve enterprise knowledge', 'The RAG workflow finds relevant enterprise material and provides it as context to the language model.'],
    ['Provide an answer', 'The assistant generates a response aimed at resolving routine inquiries and reducing manual support work.'],
  ],
  'interview-platform': [
    ['Run the conversation', 'The platform uses AI-powered conversational workflows during real-time interviews.'],
    ['Process interview responses', 'The conversational processing workflow handles inputs during the interview.'],
    ['Support assessment', 'The AI evaluation workflow uses the conversation for interview assessment.'],
  ],
  'business-intelligence': [
    ['Prepare analytics data', 'ETL pipelines transform enterprise data for analysis. The platform uses PostgreSQL for data storage.'],
    ['Apply machine learning', 'Analytics cover customer segmentation, demand forecasting, anomaly detection, and churn analysis.'],
    ['Deliver the results', 'Django REST APIs expose analytics to the React interface.'],
  ],
  'erp-warehouse': [
    ['Extract ERP changes', 'An incremental ETL pipeline reads changes from a live ERP system.'],
    ['Build analytics datasets', 'The warehouse stack uses ClickHouse with dbt to prepare data for downstream analytics.'],
    ['Serve business use cases', 'FastAPI services support segmentation, forecasting, anomaly detection, recommendations, and business reporting.'],
  ],
};
