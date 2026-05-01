const OLLAMA_API_URL = 'http://localhost:11434/api/generate';
const MODEL = 'qwen2.5:0.5b';

/**
 * Call Ollama API to analyze resume vs job description
 */
export async function analyzeWithOllama(resume, jobDescription) {
  const prompt = `You are a resume analysis expert. Compare the following resume with the job description and provide a detailed analysis in JSON format.

Resume:
${resume}

Job Description:
${jobDescription}

Please provide a JSON response with the following structure:
{
  "overallScore": <number 0-100>,
  "keywordScore": <number 0-100>,
  "wordMatchCount": <number>,
  "matchedKeywords": [<array of matched keywords>],
  "missingKeywords": [<array of missing keywords>],
  "resumeWordCount": <number>,
  "jobWordCount": <number>,
  "jobKeywordCount": <number>,
  "foundKeywordCount": <number>,
  "analysis": "<brief text analysis>"
}

Focus on:
1. Technical skills and keywords
2. Experience relevance
3. Education and certifications
4. Overall fit

Return ONLY valid JSON, no additional text.`;

  try {
    const response = await fetch(OLLAMA_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: MODEL,
        prompt: prompt,
        stream: false,
        format: 'json'
      }),
    });

    if (!response.ok) {
      throw new Error(`Ollama API error: ${response.statusText}`);
    }

    const data = await response.json();
    
    // Parse the response
    let result;
    try {
      // Ollama returns the response in the 'response' field
      const responseText = data.response || data;
      result = typeof responseText === 'string' ? JSON.parse(responseText) : responseText;
    } catch (parseError) {
      // If parsing fails, try to extract JSON from the response
      const responseText = data.response || JSON.stringify(data);
      const jsonMatch = responseText.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        result = JSON.parse(jsonMatch[0]);
      } else {
        throw new Error('Failed to parse Ollama response');
      }
    }

    return result;
  } catch (error) {
    console.error('Ollama API Error:', error);
    throw new Error(`Failed to analyze with Ollama: ${error.message}`);
  }
}

