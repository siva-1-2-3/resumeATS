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

export function extractWords(text) {
    if (!text || text.trim() === '') return [];
    
    return text
        .toLowerCase()
        .replace(/[^\w\s]/g, ' ')
        .split(/\s+/)
        .filter(word => word.length > 2 && !STOP_WORDS.has(word));
}

export function extractKeywords(text) {
    if (!text || text.trim() === '') return [];
    
    const words = extractWords(text);
    const keywordMap = new Map();
    
    words.forEach(word => {
        keywordMap.set(word, (keywordMap.get(word) || 0) + 1);
    });
    
    const textLower = text.toLowerCase();
    IMPORTANT_KEYWORDS.forEach(keyword => {
        if (textLower.includes(keyword)) {
            keywordMap.set(keyword, (keywordMap.get(keyword) || 0) + 1);
        }
    });
    
    return Array.from(keywordMap.entries())
        .sort((a, b) => b[1] - a[1])
        .slice(0, 50)
        .map(([word]) => word);
}

export function calculateWordMatch(resumeWords, jobWords) {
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

export function calculateKeywordMatch(resumeKeywords, jobKeywords) {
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

export function calculateOverallScore(wordMatch, keywordMatch) {
    const wordScore = wordMatch.percentage * 0.4;
    const keywordScore = keywordMatch.percentage * 0.6;
    return Math.round(wordScore + keywordScore);
}

export function analyzeSimple(resumeText, jobDescriptionText) {
    const resumeWords = extractWords(resumeText);
    const jobWords = extractWords(jobDescriptionText);
    const resumeKeywords = extractKeywords(resumeText);
    const jobKeywords = extractKeywords(jobDescriptionText);
    
    const wordMatch = calculateWordMatch(resumeWords, jobWords);
    const keywordMatch = calculateKeywordMatch(resumeKeywords, jobKeywords);
    const overallScore = calculateOverallScore(wordMatch, keywordMatch);
    
    return {
        overallScore,
        keywordScore: Math.round(keywordMatch.percentage),
        wordMatchCount: wordMatch.matched,
        matchedKeywords: keywordMatch.matched,
        missingKeywords: keywordMatch.missing,
        resumeWordCount: resumeWords.length,
        jobWordCount: jobWords.length,
        jobKeywordCount: jobKeywords.length,
        foundKeywordCount: keywordMatch.matchedCount,
        analysis: null
    };
}

