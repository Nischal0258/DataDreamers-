
# MarketAI Suite 🚀

**MarketAI Suite** is a high-performance, modular marketing and sales enablement platform. It leverages the **Groq LLaMA 3.3 70B** model to provide instantaneous, AI-driven insights for campaign generation, pitch creation, and predictive lead scoring.

## 🌟 Key Features

* **Campaign Architect:** Generate comprehensive marketing objectives, content ideas, and ad copy variations in seconds.
* **Intelligent Pitch Creator:** Draft persuasive 30-second elevator pitches and value propositions tailored to specific customer personas.
* **Predictive Lead Scoring:** Use AI to analyze lead quality based on budget, need, and urgency, providing a numerical score and conversion probability.
* **Groq-Powered Speed:** Utilizing LLaMA 3.3 70B via Groq for near-instantaneous inference.

## 🛠️ Tech Stack

* **Backend:** Python 3.8+, Flask, Flask-CORS
* **AI Engine:** Groq Cloud API (LLaMA 3.3 70B)
* **Frontend:** HTML5, CSS3 (Modern Purple Gradient Theme), Vanilla JavaScript (Fetch API)
* **Environment:** `python-dotenv` for secure secret management

## 🚀 Quick Start

### 1. Prerequisites

* Python 3.8 or higher installed.
* A Groq API Key (Obtain at [console.groq.com](https://console.groq.com)).

### 2. Installation

```bash
# Clone the repository
git clone https://github.com/your-username/marketai-suite.git
cd marketai-suite

# Create and activate virtual environment
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

```

### 3. Configuration

Create a `.env` file in the root directory:

```env
GROQ_API_KEY=your_actual_api_key_here
FLASK_ENV=development

```

### 4. Run the Application

```bash
python app.py

```

Navigate to `http://127.0.0.1:5000` in your browser.

## 📂 Project Structure

```text
MarketAI-Suite/
├── app.py              # Flask server & AI prompt logic
├── .env                # API keys (ignored by git)
├── requirements.txt    # Project dependencies
├── static/
│   ├── style.css       # Purple gradient UI styling
│   └── script.js       # Fetch API & DOM manipulation
└── templates/
    └── index.html      # Main dashboard interface

```

## 🧠 API Endpoints

| Endpoint | Method | Description |
| --- | --- | --- |
| `/generate_campaign` | `POST` | Returns objectives, 5 ideas, and 3 ad copies. |
| `/generate_pitch` | `POST` | Returns elevator pitch and differentiators. |
| `/lead_score` | `POST` | Returns a score (0-100) and conversion reasoning. |

## 🎨 UI Preview

The interface features a modern **Inter** font family with a deep purple gradient background (`#667eea` → `#764ba2`) and glassmorphism-inspired input cards for a premium SaaS feel.

---

