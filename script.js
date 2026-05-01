// Common stop words to filter out
const STOP_WORDS = new Set([
    'a', 'an', 'and', 'are', 'as', 'at', 'be', 'by', 'for', 'from',
    'has', 'he', 'in', 'is', 'it', 'its', 'of', 'on', 'that', 'the',
    'to', 'was', 'will', 'with', 'the', 'this', 'but', 'they', 'have',
    'had', 'what', 'said', 'each', 'which', 'their', 'time', 'if',
    'up', 'out', 'many', 'then', 'them', 'these', 'so', 'some', 'her',
    'would', 'make', 'like', 'into', 'him', 'has', 'two', 'more',
    'very', 'after', 'words', 'long', 'than', 'first', 'been', 'call',
    'who', 'oil', 'sit', 'now', 'find', 'down', 'day', 'did', 'get',
    'come', 'made', 'may', 'part'
]);

// Technical and professional keywords that are important
const IMPORTANT_KEYWORDS = [
    'python', 'javascript', 'java', 'react', 'angular', 'vue', 'node',
    'sql', 'database', 'api', 'rest', 'graphql', 'aws', 'azure', 'gcp',
    'docker', 'kubernetes', 'git', 'agile', 'scrum', 'devops', 'ci/cd',
    'machine learning', 'ai', 'data science', 'analytics', 'cloud',
    'security', 'testing', 'qa', 'frontend', 'backend', 'full stack',
    'mobile', 'ios', 'android', 'web', 'software', 'engineer', 'developer',
    'manager', 'lead', 'senior', 'junior', 'architect', 'designer'
];

/**
 * Extract words from text, removing stop words and normalizing
 */
function extractWords(text) {
    if (!text || text.trim() === '') return [];
    
    return text
        .toLowerCase()
        .replace(/[^\w\s]/g, ' ') // Remove punctuation
        .split(/\s+/)
        .filter(word => word.length > 2 && !STOP_WORDS.has(word));
}

/**
 * Extract important keywords from text
 */
function extractKeywords(text) {
    if (!text || text.trim() === '') return [];
    
    const words = extractWords(text);
    const keywordMap = new Map();
    
    // Count word frequencies
    words.forEach(word => {
        keywordMap.set(word, (keywordMap.get(word) || 0) + 1);
    });
    
    // Also check for multi-word important keywords
    const textLower = text.toLowerCase();
    IMPORTANT_KEYWORDS.forEach(keyword => {
        if (textLower.includes(keyword)) {
            keywordMap.set(keyword, (keywordMap.get(keyword) || 0) + 1);
        }
    });
    
    // Sort by frequency and return top keywords
    return Array.from(keywordMap.entries())
        .sort((a, b) => b[1] - a[1])
        .slice(0, 50) // Top 50 keywords
        .map(([word]) => word);
}

/**
 * Calculate word match score
 */
function calculateWordMatch(resumeWords, jobWords) {
    const resumeSet = new Set(resumeWords);
    const jobSet = new Set(jobWords);
    
    let matched = 0;
    jobSet.forEach(word => {
        if (resumeSet.has(word)) {
            matched++;
        }
    });
    
    return {
        matched,
        total: jobSet.size,
        percentage: jobSet.size > 0 ? (matched / jobSet.size) * 100 : 0
    };
}

/**
 * Calculate keyword match score
 */
function calculateKeywordMatch(resumeKeywords, jobKeywords) {
    const resumeSet = new Set(resumeKeywords);
    const jobSet = new Set(jobKeywords);
    
    const matched = [];
    const missing = [];
    
    jobSet.forEach(keyword => {
        if (resumeSet.has(keyword)) {
            matched.push(keyword);
        } else {
            missing.push(keyword);
        }
    });
    
    return {
        matched,
        missing,
        matchedCount: matched.length,
        total: jobSet.size,
        percentage: jobSet.size > 0 ? (matched.length / jobSet.size) * 100 : 0
    };
}

/**
 * Calculate overall match score (weighted combination)
 */
function calculateOverallScore(wordMatch, keywordMatch) {
    // Weight: 40% word match, 60% keyword match (keywords are more important)
    const wordScore = wordMatch.percentage * 0.4;
    const keywordScore = keywordMatch.percentage * 0.6;
    
    return Math.round(wordScore + keywordScore);
}

/**
 * Main analysis function
 */
function analyzeMatch() {
    const resumeText = document.getElementById('resume').value.trim();
    const jobDescriptionText = document.getElementById('jobDescription').value.trim();
    
    if (!resumeText || !jobDescriptionText) {
        alert('Please enter both resume and job description text.');
        return;
    }
    
    // Extract words and keywords
    const resumeWords = extractWords(resumeText);
    const jobWords = extractWords(jobDescriptionText);
    const resumeKeywords = extractKeywords(resumeText);
    const jobKeywords = extractKeywords(jobDescriptionText);
    
    // Calculate matches
    const wordMatch = calculateWordMatch(resumeWords, jobWords);
    const keywordMatch = calculateKeywordMatch(resumeKeywords, jobKeywords);
    const overallScore = calculateOverallScore(wordMatch, keywordMatch);
    
    // Display results
    displayResults({
        overallScore,
        keywordScore: Math.round(keywordMatch.percentage),
        wordMatchCount: wordMatch.matched,
        matchedKeywords: keywordMatch.matched,
        missingKeywords: keywordMatch.missing,
        resumeWordCount: resumeWords.length,
        jobWordCount: jobWords.length,
        jobKeywordCount: jobKeywords.length,
        foundKeywordCount: keywordMatch.matchedCount
    });
}

/**
 * Display analysis results
 */
function displayResults(results) {
    const resultsDiv = document.getElementById('results');
    resultsDiv.classList.remove('hidden');
    
    // Update scores
    document.getElementById('overallScore').textContent = `${results.overallScore}%`;
    document.getElementById('keywordScore').textContent = `${results.keywordScore}%`;
    document.getElementById('wordMatchCount').textContent = results.wordMatchCount;
    
    // Update matched keywords
    const matchedKeywordsDiv = document.getElementById('matchedKeywords');
    if (results.matchedKeywords.length > 0) {
        matchedKeywordsDiv.innerHTML = results.matchedKeywords
            .map(keyword => `<span class="keyword matched">${keyword}</span>`)
            .join('');
    } else {
        matchedKeywordsDiv.innerHTML = '<p style="color: #999;">No keywords matched</p>';
    }
    
    // Update missing keywords
    const missingKeywordsDiv = document.getElementById('missingKeywords');
    if (results.missingKeywords.length > 0) {
        missingKeywordsDiv.innerHTML = results.missingKeywords
            .slice(0, 30) // Show top 30 missing keywords
            .map(keyword => `<span class="keyword missing">${keyword}</span>`)
            .join('');
    } else {
        missingKeywordsDiv.innerHTML = '<p style="color: #999;">All keywords found! Great match!</p>';
    }
    
    // Update stats
    document.getElementById('resumeWordCount').textContent = results.resumeWordCount;
    document.getElementById('jobWordCount').textContent = results.jobWordCount;
    document.getElementById('jobKeywordCount').textContent = results.jobKeywordCount;
    document.getElementById('foundKeywordCount').textContent = results.foundKeywordCount;
    
    // Scroll to results
    resultsDiv.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

/**
 * Clear all inputs and results
 */
function clearAll() {
    document.getElementById('resume').value = '';
    document.getElementById('jobDescription').value = '';
    document.getElementById('results').classList.add('hidden');
}

// Event listeners
document.getElementById('analyzeBtn').addEventListener('click', analyzeMatch);
document.getElementById('clearBtn').addEventListener('click', clearAll);

// Allow Enter+Ctrl/Cmd to analyze
document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
        analyzeMatch();
    }
});

