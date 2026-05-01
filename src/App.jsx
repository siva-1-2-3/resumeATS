import { useState } from 'react'
import { analyzeWithOllama } from './services/ollamaService'
import { analyzeSimple } from './utils/simpleComparison'
import './App.css'

function App() {
  const [resume, setResume] = useState('')
  const [jobDescription, setJobDescription] = useState('')
  const [useLLM, setUseLLM] = useState(false)
  const [loading, setLoading] = useState(false)
  const [results, setResults] = useState(null)
  const [error, setError] = useState(null)

  const handleAnalyze = async () => {
    if (!resume.trim() || !jobDescription.trim()) {
      setError('Please enter both resume and job description text.')
      return
    }

    setLoading(true)
    setError(null)
    setResults(null)

    try {
      let analysisResults;
      
      if (useLLM) {
        // Use Ollama API
        analysisResults = await analyzeWithOllama(resume, jobDescription)
      } else {
        // Use simple comparison
        analysisResults = analyzeSimple(resume, jobDescription)
      }

      setResults(analysisResults)
    } catch (err) {
      setError(err.message || 'An error occurred during analysis.')
      console.error('Analysis error:', err)
    } finally {
      setLoading(false)
    }
  }

  const handleClear = () => {
    setResume('')
    setJobDescription('')
    setResults(null)
    setError(null)
  }

  return (
    <div className="container">
      <header>
        <h1>Resume vs Job Description Analyzer</h1>
        <p className="subtitle">Compare your resume with a job description and get detailed insights</p>
      </header>

      <div className="mode-toggle">
        <label className="toggle-label">
          <input
            type="checkbox"
            checked={useLLM}
            onChange={(e) => setUseLLM(e.target.checked)}
            disabled={loading}
          />
          <span>Use LLM Analysis (Ollama - qwen2.5:0.5b)</span>
        </label>
        <p className="toggle-hint">
          {useLLM 
            ? 'Using AI-powered analysis via Ollama API' 
            : 'Using simple keyword-based comparison'}
        </p>
      </div>

      <div className="input-section">
        <div className="input-group">
          <label htmlFor="resume">Resume</label>
          <textarea
            id="resume"
            value={resume}
            onChange={(e) => setResume(e.target.value)}
            placeholder="Paste your resume text here..."
            rows={15}
            disabled={loading}
          />
        </div>
        <div className="input-group">
          <label htmlFor="jobDescription">Job Description</label>
          <textarea
            id="jobDescription"
            value={jobDescription}
            onChange={(e) => setJobDescription(e.target.value)}
            placeholder="Paste the job description here..."
            rows={15}
            disabled={loading}
          />
        </div>
      </div>

      <div className="button-section">
        <button
          className="analyze-btn"
          onClick={handleAnalyze}
          disabled={loading}
        >
          {loading ? 'Analyzing...' : 'Analyze Match'}
        </button>
        <button
          className="clear-btn"
          onClick={handleClear}
          disabled={loading}
        >
          Clear All
        </button>
      </div>

      {error && (
        <div className="error-message">
          <strong>Error:</strong> {error}
          {useLLM && (
            <p className="error-hint">
              Make sure Ollama is running on localhost:11434 and the qwen2.5:0.5b model is installed.
              Run: <code>ollama pull qwen2.5:0.5b</code>
            </p>
          )}
        </div>
      )}

      {results && (
        <div className="results">
          <h2>Analysis Results</h2>
          
          {results.analysis && (
            <div className="analysis-text">
              <h3>AI Analysis</h3>
              <p>{results.analysis}</p>
            </div>
          )}

          <div className="score-cards">
            <div className="score-card">
              <div className="score-value">{results.overallScore}%</div>
              <div className="score-label">Overall Match Score</div>
            </div>
            <div className="score-card">
              <div className="score-value">{results.keywordScore}%</div>
              <div className="score-label">Keyword Match Score</div>
            </div>
            <div className="score-card">
              <div className="score-value">{results.wordMatchCount}</div>
              <div className="score-label">Words Matched</div>
            </div>
          </div>

          <div className="details-section">
            <div className="detail-box">
              <h3>Matched Keywords</h3>
              <div className="keyword-list">
                {results.matchedKeywords && results.matchedKeywords.length > 0 ? (
                  results.matchedKeywords.map((keyword, index) => (
                    <span key={index} className="keyword matched">
                      {keyword}
                    </span>
                  ))
                ) : (
                  <p style={{ color: '#999' }}>No keywords matched</p>
                )}
              </div>
            </div>
            <div className="detail-box">
              <h3>Missing Keywords</h3>
              <div className="keyword-list">
                {results.missingKeywords && results.missingKeywords.length > 0 ? (
                  results.missingKeywords.slice(0, 30).map((keyword, index) => (
                    <span key={index} className="keyword missing">
                      {keyword}
                    </span>
                  ))
                ) : (
                  <p style={{ color: '#999' }}>All keywords found! Great match!</p>
                )}
              </div>
            </div>
          </div>

          <div className="stats-section">
            <div className="stat-item">
              <span className="stat-label">Resume Word Count:</span>
              <span className="stat-value">{results.resumeWordCount}</span>
            </div>
            <div className="stat-item">
              <span className="stat-label">Job Description Word Count:</span>
              <span className="stat-value">{results.jobWordCount}</span>
            </div>
            <div className="stat-item">
              <span className="stat-label">Unique Keywords in Job Description:</span>
              <span className="stat-value">{results.jobKeywordCount}</span>
            </div>
            <div className="stat-item">
              <span className="stat-label">Keywords Found in Resume:</span>
              <span className="stat-value">{results.foundKeywordCount}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default App

