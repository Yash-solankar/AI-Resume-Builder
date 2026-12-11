# AI-Resume-Builder


```
AI-Resume-Builder-Main
├─ AGENT_UPDATES.md
├─ ai-service-python
│  ├─ app
│  │  ├─ agent
│  │  │  ├─ handler.py
│  │  │  ├─ prompts.py
│  │  │  ├─ state.py
│  │  │  └─ tools.py
│  │  └─ schemas
│  │     └─ chat.py
│  ├─ chat_console.py
│  ├─ checkpoints.db
│  ├─ checkpoints.db-shm
│  ├─ checkpoints.db-wal
│  ├─ main.py
│  ├─ requirements.txt
│  ├─ restart.bat
│  └─ test_gemini.py
├─ backend
│  ├─ package.json
│  ├─ server.js
│  └─ src
│     ├─ app.js
│     ├─ config
│     │  └─ db.js
│     ├─ controllers
│     │  ├─ authController.js
│     │  └─ resumeController.js
│     ├─ middleware
│     │  └─ authMiddleware.js
│     ├─ models
│     │  ├─ Resume.js
│     │  └─ User.js
│     └─ routes
│        ├─ aiRoutes.js
│        ├─ authRoutes.js
│        └─ resumeRoutes.js
├─ COMPLETE_TESTING_GUIDE.md
├─ DEBUGGING_GUIDE.md
├─ FINAL_SUMMARY.md
├─ FIXES_APPLIED.md
├─ FIX_COMPLETE_SUMMARY.md
├─ frontend
│  ├─ eslint.config.mjs
│  ├─ jsconfig.json
│  ├─ next.config.mjs
│  ├─ package.json
│  ├─ postcss.config.mjs
│  ├─ public
│  │  ├─ file.svg
│  │  ├─ globe.svg
│  │  ├─ next.svg
│  │  ├─ vercel.svg
│  │  └─ window.svg
│  ├─ README.md
│  ├─ src
│  │  ├─ app
│  │  │  ├─ (auth)
│  │  │  │  ├─ login
│  │  │  │  │  └─ page.jsx
│  │  │  │  └─ signup
│  │  │  │     └─ page.jsx
│  │  │  ├─ editor
│  │  │  │  └─ [resumeId]
│  │  │  │     └─ page.jsx
│  │  │  ├─ favicon.ico
│  │  │  ├─ globals.css
│  │  │  ├─ layout.js
│  │  │  ├─ my-resumes
│  │  │  │  └─ page.jsx
│  │  │  ├─ page.js
│  │  │  └─ templates
│  │  │     └─ page.jsx
│  │  ├─ components
│  │  │  ├─ ai
│  │  │  │  ├─ ActionApprovalPrompt.jsx
│  │  │  │  ├─ EnhancedAiChatPanel.jsx
│  │  │  │  └─ MarkdownMessage.jsx
│  │  │  ├─ AiChatPanel.jsx
│  │  │  ├─ editor
│  │  │  │  ├─ AddSectionModal.jsx
│  │  │  │  ├─ ContentPanel.jsx
│  │  │  │  ├─ EditorTopBar.jsx
│  │  │  │  ├─ EnhancedRightPanelSectionsList.jsx
│  │  │  │  ├─ forms
│  │  │  │  │  ├─ CertificationsForm.jsx
│  │  │  │  │  ├─ EducationForm.jsx
│  │  │  │  │  ├─ ExperienceForm.jsx
│  │  │  │  │  ├─ PersonalInfoForm.jsx
│  │  │  │  │  ├─ ProjectsForm.jsx
│  │  │  │  │  ├─ SkillsForm.jsx
│  │  │  │  │  └─ SummaryForm.jsx
│  │  │  │  ├─ LeftPanel.jsx
│  │  │  │  ├─ MiddlePanelPreview.jsx
│  │  │  │  ├─ MobileEditorLayout.jsx
│  │  │  │  ├─ PreviewModal.jsx
│  │  │  │  ├─ RightPanelSectionsList.jsx
│  │  │  │  ├─ StylePanel.jsx
│  │  │  │  ├─ styles
│  │  │  │  │  ├─ CertificationsSettings.jsx
│  │  │  │  │  ├─ EducationSettings.jsx
│  │  │  │  │  ├─ ExperienceSettings.jsx
│  │  │  │  │  ├─ PersonalInfoSettings.jsx
│  │  │  │  │  ├─ ProjectsSettings.jsx
│  │  │  │  │  ├─ SectionHeadingSettings.jsx
│  │  │  │  │  ├─ SkillsSettings.jsx
│  │  │  │  │  └─ StyleControls.jsx
│  │  │  │  └─ ZoomablePreview.jsx
│  │  │  ├─ Header.jsx
│  │  │  ├─ ProfileDropdown.jsx
│  │  │  ├─ resume
│  │  │  │  ├─ PrintableResume.jsx
│  │  │  │  ├─ ResumeSection.jsx
│  │  │  │  └─ sections
│  │  │  │     ├─ CertificationsSection.jsx
│  │  │  │     ├─ EducationSection.jsx
│  │  │  │     ├─ ExperienceSection.jsx
│  │  │  │     ├─ PersonalInfoSection.jsx
│  │  │  │     ├─ ProjectsSection.jsx
│  │  │  │     ├─ SkillsSection.jsx
│  │  │  │     └─ SummarySection.jsx
│  │  │  ├─ ResumeForm.jsx
│  │  │  ├─ temps
│  │  │  │  ├─ ClassicTemplate.jsx
│  │  │  │  ├─ MinimalistTemplate.jsx
│  │  │  │  ├─ ModernTemplate.jsx
│  │  │  │  └─ TechTemplate.jsx
│  │  │  └─ ui
│  │  │     ├─ Button.jsx
│  │  │     ├─ Card.jsx
│  │  │     ├─ Input.jsx
│  │  │     └─ RichTextInput.jsx
│  │  ├─ context
│  │  │  └─ AuthContext.js
│  │  └─ lib
│  │     ├─ api.js
│  │     ├─ auth.js
│  │     ├─ data.js
│  │     └─ sectionTemplates.js
│  ├─ tailwind.config.js
│  ├─ temp.js
│  └─ UPDATES
│     ├─ HOMEPAGE_TEMPLATES_UPDATE.md
│     └─ VISUAL_CHANGES.md
├─ IMPLEMENTATION_SUMMARY.md
├─ project_structure.txt
├─ README.md
├─ SKILLS_SECTION_FIX.md
├─ structure.txt
├─ systemArchitecture.md
├─ TESTING_GUIDE_SKILLS.md
└─ VISUAL_FIX_GUIDE.md

```