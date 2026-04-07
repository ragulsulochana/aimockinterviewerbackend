let openai = null;

const questionBank = [
  { id: 'ds1', topic: 'Data Structures', difficulty: 'easy', text: 'What is the difference between an array and a linked list?', keywords: ['array', 'linked list', 'memory', 'index', 'pointer', 'node'] },
  { id: 'al1', topic: 'Algorithms', difficulty: 'easy', text: 'Explain the difference between BFS and DFS.', keywords: ['bfs', 'dfs', 'queue', 'stack', 'graph', 'visited'] },
  { id: 'db1', topic: 'DBMS', difficulty: 'easy', text: 'What is the difference between SQL and NoSQL databases?', keywords: ['sql', 'nosql', 'schema', 'document', 'acid', 'scalability'] },
  { id: 're1', topic: 'React', difficulty: 'easy', text: 'Tell me about your experience with React.', keywords: ['component', 'state', 'props', 'hooks', 'jsx'] },
  { id: 'bh1', topic: 'Behavioral', difficulty: 'easy', text: 'Describe a challenging project you worked on recently.', keywords: ['challenge', 'solution', 'team', 'result', 'impact'] },
  { id: 'sd1', topic: 'System Design', difficulty: 'medium', text: 'How would you design a URL shortener like bit.ly?', keywords: ['hash', 'database', 'redirect', 'cache', 'scalability'] },
  { id: 'db2', topic: 'DBMS', difficulty: 'medium', text: 'Explain database indexing and when you would use it.', keywords: ['index', 'query', 'performance', 'read', 'write', 'b-tree'] },
  { id: 're2', topic: 'React', difficulty: 'medium', text: 'Explain useEffect and its dependency array.', keywords: ['useeffect', 'dependency', 'cleanup', 'side effect', 'render'] },
  { id: 'os1', topic: 'Operating Systems', difficulty: 'medium', text: 'Explain deadlock and the four conditions required for it.', keywords: ['deadlock', 'mutual exclusion', 'hold and wait', 'preemption', 'circular wait'] },
  { id: 'ml1', topic: 'Machine Learning', difficulty: 'medium', text: 'What is the difference between supervised and unsupervised learning?', keywords: ['label', 'classification', 'clustering', 'regression', 'features'] },
  { id: 'sd2', topic: 'System Design', difficulty: 'hard', text: 'Design a distributed cache system. What are the key considerations?', keywords: ['cache', 'eviction', 'consistency', 'replication', 'sharding', 'ttl'] },
  { id: 'al2', topic: 'Algorithms', difficulty: 'hard', text: "Explain Dijkstra's algorithm and its time complexity.", keywords: ['shortest path', 'priority queue', 'greedy', 'weight', 'relaxation'] },
];

const skillTopicMap = {
  react: 'React',
  javascript: 'React',
  typescript: 'React',
  node: 'System Design',
  nodejs: 'System Design',
  express: 'System Design',
  mongodb: 'DBMS',
  sql: 'DBMS',
  database: 'DBMS',
  algorithms: 'Algorithms',
  dsa: 'Data Structures',
  python: 'Machine Learning',
  'machine learning': 'Machine Learning',
};

const getOpenAI = () => {
  const apiKey = process.env.AI_API_KEY;
  const hasRealKey = apiKey && !apiKey.includes('your_') && apiKey.length > 20;

  if (!openai && hasRealKey) {
    try {
      const OpenAI = require('openai');

      openai = new OpenAI({
        apiKey,
      });

    } catch (error) {
      console.error("OpenAI init error:", error.message);
    }
  }

  return openai;
};

const selectFallbackQuestions = (resumeSkills = []) => {
  const topics = new Set(
    resumeSkills
      .map(skill => skillTopicMap[String(skill).toLowerCase().trim()])
      .filter(Boolean)
  );

  const prioritized = topics.size
    ? questionBank.filter(question => topics.has(question.topic))
    : [];

  const remaining = questionBank.filter(
    question => !prioritized.some(selected => selected.id === question.id)
  );

  return [...prioritized, ...remaining].slice(0, 10);
};

const generateQuestions = async (jobTitle, experience, resumeSkills = []) => {
  const client = getOpenAI();

  if (!client) {
    return selectFallbackQuestions(resumeSkills);
  }

  try {
    const response = await client.chat.completions.create({
      model: process.env.AI_MODEL || 'gpt-4o-mini',
      response_format: { type: 'json_object' },
      messages: [
        {
          role: 'system',
          content: 'Return JSON with a questions array. Each item needs id, topic, difficulty, text, and keywords array.',
        },
        {
          role: 'user',
          content: `Create 10 interview questions for ${jobTitle || 'Software Developer'} with experience ${experience || 'not specified'} and resume skills ${resumeSkills.join(', ') || 'not provided'}.`,
        },
      ],
    });

    const parsed = JSON.parse(response.choices[0].message.content);
    if (Array.isArray(parsed.questions) && parsed.questions.length > 0) {
      return parsed.questions.map((question, index) => ({
        id: question.id || `ai-${index + 1}`,
        topic: question.topic || 'General',
        difficulty: ['easy', 'medium', 'hard'].includes(question.difficulty) ? question.difficulty : 'medium',
        text: question.text,
        keywords: Array.isArray(question.keywords) ? question.keywords : [],
      })).filter(question => question.text);
    }
  } catch (error) {
    console.error('AI question generation failed, using fallback questions:', error.message);
  }

  return selectFallbackQuestions(resumeSkills);
};

const evaluateAnswer = async (answer, question = {}) => {
  const text = String(answer || '').trim();
  const words = text.split(/\s+/).filter(Boolean);
  const answerLower = text.toLowerCase();
  const keywords = Array.isArray(question?.keywords) ? question.keywords : [];
  const keywordHits = keywords.filter(keyword => answerLower.includes(String(keyword).toLowerCase())).length;
  const keywordScore = keywords.length ? (keywordHits / keywords.length) * 50 : 25;
  const lengthScore = Math.min(35, words.length * 1.5);
  const structureScore = /[.!?]/.test(text) ? 15 : 8;
  const score = Math.max(0, Math.min(100, Math.round(keywordScore + lengthScore + structureScore)));
  const communicationScore = Math.max(1, Math.min(10, Math.round(score / 10)));

  return {
    score,
    communicationScore,
    feedback: score >= 70
      ? 'Good answer. Keep adding concrete examples and tradeoffs.'
      : 'Add more detail, relevant keywords, and a structured example.',
  };
};

module.exports = {
  getOpenAI,
  generateQuestions,
  evaluateAnswer,
};
