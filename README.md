# Resume vs Job Description Analyzer (React + Ollama)

A React-based web application that compares your resume with a job description using either simple keyword matching or AI-powered analysis via Ollama.

## Features

- **Dual Analysis Modes**:
  - Simple keyword-based comparison (fast, no dependencies)
  - LLM-powered analysis using Ollama (qwen2.5:0.5b model)
- **Side-by-side text input** for resume and job description
- **Comprehensive scoring** including overall match, keyword match, and word counts
- **Visual keyword display** showing matched and missing keywords
- **Detailed statistics** and analysis
- **AI Analysis** - When using LLM mode, get detailed text analysis of the match

## Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Ollama (for LLM analysis mode)
- Git (for cloning the repository)

---

## Installation & Setup

### For macOS

#### Step 1: Install Node.js

1. **Using Homebrew (Recommended)**:
   ```bash
   # Install Homebrew if you don't have it
   /bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"
   
   # Install Node.js
   brew install node
   ```

2. **Or download from official website**:
   - Visit [nodejs.org](https://nodejs.org/)
   - Download the macOS installer (.pkg file)
   - Run the installer and follow the instructions
   - Verify installation:
     ```bash
     node --version
     npm --version
     ```

#### Step 2: Install Ollama (for LLM mode)

1. **Using Homebrew**:
   ```bash
   brew install ollama
   ```

2. **Or download from official website**:
   - Visit [ollama.ai](https://ollama.ai)
   - Download the macOS installer
   - Run the installer
   - Verify installation:
     ```bash
     ollama --version
     ```

3. **Start Ollama service**:
   ```bash
   ollama serve
   ```
   Keep this terminal window open. The service will run on `http://localhost:11434`

4. **Pull the required model** (in a new terminal):
   ```bash
   ollama pull qwen2.5:0.5b
   ```

#### Step 3: Clone and Setup the Project

1. **Clone the repository**:
   ```bash
   git clone https://github.com/ngdeveloper-projects/resume-match-score.git
   cd resume-match-score
   ```

2. **Install project dependencies**:
   ```bash
   npm install
   ```

#### Step 4: Run the Application

```bash
npm run dev
```

The app will be available at `http://localhost:3000`

Open your browser and navigate to `http://localhost:3000`

---

### For Windows

#### Step 1: Install Node.js

1. **Download Node.js**:
   - Visit [nodejs.org](https://nodejs.org/)
   - Download the Windows Installer (.msi) for the LTS version
   - Run the installer
   - Check "Automatically install the necessary tools" during installation
   - Complete the installation wizard

2. **Verify installation**:
   - Open Command Prompt (cmd) or PowerShell
   - Run:
     ```cmd
     node --version
     npm --version
     ```

#### Step 2: Install Ollama (for LLM mode)

1. **Download Ollama for Windows**:
   - Visit [ollama.ai](https://ollama.ai)
   - Download the Windows installer
   - Run the installer and follow the setup wizard
   - Ollama will be added to your PATH automatically

2. **Verify installation**:
   - Open Command Prompt or PowerShell
   - Run:
     ```cmd
     ollama --version
     ```

3. **Start Ollama service**:
   - Open Command Prompt or PowerShell
   - Run:
     ```cmd
     ollama serve
     ```
   - Keep this window open. The service will run on `http://localhost:11434`

4. **Pull the required model** (in a new Command Prompt/PowerShell window):
   ```cmd
   ollama pull qwen2.5:0.5b
   ```

#### Step 3: Clone and Setup the Project

1. **Install Git for Windows** (if not already installed):
   - Download from [git-scm.com](https://git-scm.com/download/win)
   - Run the installer with default settings

2. **Clone the repository**:
   - Open Command Prompt or PowerShell
   - Navigate to your desired directory:
     ```cmd
     cd C:\Users\YourUsername\Documents
     ```
   - Clone the repository:
     ```cmd
     git clone https://github.com/ngdeveloper-projects/resume-match-score.git
     cd resume-match-score
     ```

3. **Install project dependencies**:
   ```cmd
     npm install
     ```

#### Step 4: Run the Application

```cmd
npm run dev
```

The app will be available at `http://localhost:3000`

Open your browser and navigate to `http://localhost:3000`

---

## Usage

1. **Choose Analysis Mode**:
   - Check the "Use LLM Analysis" checkbox for AI-powered analysis (requires Ollama)
   - Leave unchecked for simple keyword-based comparison

2. **Enter Your Resume**:
   - Paste your resume text in the left text area

3. **Enter Job Description**:
   - Paste the job description in the right text area

4. **Analyze**:
   - Click "Analyze Match" button
   - Wait for the analysis to complete (LLM mode may take longer)

5. **Review Results**:
   - **Overall Match Score** (0-100%) - Overall compatibility score
   - **Keyword Match Score** - Percentage of important keywords found
   - **Words Matched** - Number of matching words
   - **Matched Keywords** (green badges) - Keywords found in both texts
   - **Missing Keywords** (red badges) - Important keywords from job description not in resume
   - **Statistics** - Word counts and keyword statistics
   - **AI Analysis** (LLM mode only) - Detailed text analysis of the match

---

## Troubleshooting

### Common Issues

#### "Ollama API error" or Connection Failed

**macOS:**
- Ensure Ollama is running: `ollama serve`
- Check if the service is accessible: `curl http://localhost:11434/api/tags`
- Verify the model is installed: `ollama list`

**Windows:**
- Ensure Ollama is running in a Command Prompt window
- Check Windows Firewall isn't blocking port 11434
- Verify the model is installed: `ollama list`

#### CORS Errors

If you encounter CORS errors when using LLM mode:
- Make sure Ollama is running on `localhost:11434`
- The app should be running on `localhost:3000`
- Both should be on the same origin (localhost)

#### npm install fails

**macOS:**
- Try clearing npm cache: `npm cache clean --force`
- Ensure you have the latest npm: `npm install -g npm@latest`

**Windows:**
- Run Command Prompt as Administrator
- Clear npm cache: `npm cache clean --force`
- Update npm: `npm install -g npm@latest`

#### Port 3000 already in use

**macOS:**
- Find and kill the process:
  ```bash
  lsof -ti:3000 | xargs kill -9
  ```

**Windows:**
- Find and kill the process:
  ```cmd
  netstat -ano | findstr :3000
  taskkill /PID <PID> /F
  ```

---

## LLM Mode Setup Details

### Requirements for LLM Mode:
1. Ollama must be installed and running
2. The model `qwen2.5:0.5b` must be downloaded
3. Ollama API should be accessible at `http://localhost:11434`

### Verifying Ollama Setup:

**macOS:**
```bash
# Check if Ollama is running
curl http://localhost:11434/api/tags

# List installed models
ollama list

# If qwen2.5:0.5b is not listed, pull it
ollama pull qwen2.5:0.5b
```

**Windows:**
```cmd
# Check if Ollama is running (in PowerShell)
Invoke-WebRequest -Uri http://localhost:11434/api/tags

# List installed models
ollama list

# If qwen2.5:0.5b is not listed, pull it
ollama pull qwen2.5:0.5b
```

---

## Scoring Algorithm

### Simple Mode:
- **Word Match**: Compares all words (excluding stop words) between resume and job description
- **Keyword Match**: Focuses on important technical and professional keywords
- **Overall Score**: Weighted combination (40% word match + 60% keyword match)

### LLM Mode:
- Uses AI to analyze semantic similarity, context, and relevance
- Provides detailed text analysis of the match
- More nuanced understanding of skills and experience
- Considers context and meaning, not just exact word matches

---

## Project Structure

```
resume-match-score/
├── index.html              # Main HTML file
├── package.json            # Dependencies and scripts
├── vite.config.js          # Vite configuration
├── README.md               # This file
└── src/
    ├── App.jsx             # Main React component
    ├── App.css             # Application styles
    ├── main.jsx            # React entry point
    ├── services/
    │   └── ollamaService.js # Ollama API integration
    └── utils/
        └── simpleComparison.js # Simple comparison logic
```

---

## Technologies

- **React 18** - UI framework
- **Vite** - Build tool and dev server
- **Ollama API** - Local LLM inference (qwen2.5:0.5b model)

---

## Browser Compatibility

Works in all modern browsers:
- Chrome (recommended)
- Firefox
- Safari
- Edge

---

## Development

### Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

### Preview Production Build

```bash
npm run preview
```

---

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## License

This project is open source and available under the MIT License.

---

## Support

For issues, questions, or contributions, please open an issue on the [GitHub repository](https://github.com/ngdeveloper-projects/resume-match-score).
