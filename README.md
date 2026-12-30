# InterviewAi

**InterviewForge AI** is an AI-powered personalized interview preparation platform that helps candidates prepare for job interviews based on their **target job role, resume, and self-description**.

Instead of providing generic interview questions, the application analyzes the candidate's profile against the requirements of a specific job description and generates a customized interview preparation experience.

## 🚀 What It Does

The application takes three primary inputs:

* 📄 **Job Description** — Requirements, responsibilities, and skills expected for the target role.
* 📑 **Resume** — Candidate's education, skills, projects, experience, and technical background.
* 👤 **Self Description** — Candidate's personal introduction, strengths, interests, and career goals.

The AI analyzes these inputs together and generates a personalized interview report.

## ✨ Key Features

### 1. Job Description Analysis

Analyzes the target job description to identify:

* Required technical skills
* Required soft skills
* Responsibilities
* Role-specific expectations
* Important technologies and tools

### 2. Resume Analysis

Analyzes the candidate's resume to understand:

* Technical skills
* Projects
* Education
* Internship/experience
* Programming languages
* Tools and technologies

### 3. Personalized Interview Questions

Generates interview questions based on the candidate's profile and target role, including:

* 💻 Technical Questions
* 🧠 Problem-solving Questions
* 🗣️ Behavioral Questions
* 🎯 Role-specific Questions
* 📌 Resume-based Questions

### 4. Skill Gap Analysis

Compares the candidate's current skills with the requirements of the target job and identifies areas that require improvement.

Skill gaps can be categorized based on their importance and relevance to the target role.

### 5. Day-wise Preparation Plan

Creates a structured preparation roadmap based on the identified skill gaps.

The plan can include:

* Topics to study
* Technical concepts
* Practice questions
* Interview preparation tasks
* Behavioral preparation
* Revision activities

### 6. Interview Match Analysis

The AI evaluates how closely the candidate's current profile matches the target job requirements and provides an overall compatibility analysis.

## 🏗️ How It Works

```text
             Job Description
                    │
                    ▼
                ┌─────────┐
Resume ────────►│   AI    │◄──────── Self Description
                │Analysis │
                └────┬────┘
                     │
          ┌──────────┼───────────┐
          ▼          ▼           ▼
     Technical   Behavioral   Skill Gap
     Questions   Questions     Analysis
          │          │           │
          └──────────┼───────────┘
                     ▼
            Day-wise Preparation
                  Plan
```

## 🛠️ Technology Stack

### Frontend

* React
* Vite
* JavaScript
* SCSS

### Backend

* Node.js
* Express.js
* MongoDB
* Mongoose
* JWT Authentication

### AI

* Google Gemini API
* AI-powered structured output generation

### Other Technologies

* REST APIs
* PDF Resume Processing
* Authentication & Authorization
* File Upload Handling

## 🎯 Project Goal

The goal of InterviewForge AI is to make interview preparation more **personalized, role-specific, and data-driven**.

Rather than preparing from a generic list of interview questions, candidates can receive preparation material based on the actual requirements of the job they are targeting and the skills demonstrated in their resume.

## ▲ Deployment (Vercel)

This repository is pre-configured for **single-project full-stack deployment on Vercel** (Frontend served via CDN + Backend Express API via Serverless Functions on the same origin).

### Option 1: Single Vercel Project (Recommended)

1. Import this repository into [Vercel](https://vercel.com/new) and keep the **Root Directory** as `.` (default).
   * Vercel will automatically pick up `vercel.json` and `api/index.js`.
2. In your Vercel project, go to the **Storage** tab → **Create Database** → choose **Neon** (Postgres) or **Supabase** (Postgres) and connect it to your project.
   * Vercel automatically sets `POSTGRES_URL` / `DATABASE_URL`. Tables are created automatically on first request — no manual SQL setup needed.
3. Add the remaining **Environment Variables** in Vercel Project Settings:
   * `JWT_SECRET` — A strong random secret for signing auth tokens
   * `GOOGLE_GENAI_API_KEY` — Your Google Gemini API key
4. Redeploy — then open `/register` to create your account (old MongoDB accounts do not carry over to the new PostgreSQL database).

### Option 2: Separate Frontend & Backend Projects

* **Backend**: Import with Root Directory `Backend`. Connect a Postgres database (`DATABASE_URL` or `POSTGRES_URL`) and set `JWT_SECRET`, `GOOGLE_GENAI_API_KEY`, and `CLIENT_URL` (your deployed frontend URL, comma-separated for multiple origins).
* **Frontend**: Import with Root Directory `Frontend`. Set `VITE_API_URL` to your deployed backend URL.

## 🔮 Future Improvements

Possible future enhancements include:

* AI-powered mock interview conversations
* Voice-based interviews
* Real-time answer evaluation
* Coding interview practice
* Resume improvement suggestions
* Job recommendation system
* Interview performance tracking
* Personalized learning resources
* Interview history and progress dashboard

## 👨‍💻 Project

**InterviewForge AI** — Personalized AI-powered interview preparation platform.
