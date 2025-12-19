/**
 * API service for communicating with the backend
 * Handles all HTTP requests to the cognitive testing system API
 */

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8000/api';

class APIService {
  constructor(baseURL = API_BASE_URL) {
    this.baseURL = baseURL;
  }

  async request(endpoint, options = {}) {
    try {
      const url = `${this.baseURL}${endpoint}`;
      const response = await fetch(url, {
        headers: {
          'Content-Type': 'application/json',
          ...options.headers,
        },
        ...options,
      });

      if (!response.ok) {
        throw new Error(`API Error: ${response.status} ${response.statusText}`);
      }

      return await response.json();
    } catch (error) {
      console.error('API Request Error:', error);
      throw error;
    }
  }

  // ===== Test Management =====

  async getHealthStatus() {
    return this.request('/health');
  }

  async listTests(difficulty = null) {
    const url = difficulty ? `/tests?difficulty=${difficulty}` : '/tests';
    return this.request(url);
  }

  async getTest(testId) {
    return this.request(`/tests/${testId}`);
  }

  // ===== Test Sessions =====

  async startTestSession(candidateName, testId) {
    return this.request('/sessions', {
      method: 'POST',
      body: JSON.stringify({
        candidate_name: candidateName,
        test_id: testId,
      }),
    });
  }

  async submitTest(sessionId, answers) {
    return this.request(`/sessions/${sessionId}/submit`, {
      method: 'POST',
      body: JSON.stringify({
        session_id: sessionId,
        answers: answers,
      }),
    });
  }

  async getSession(sessionId) {
    return this.request(`/sessions/${sessionId}`);
  }

  async listCandidateSessions(candidateName) {
    return this.request(`/sessions?candidate_name=${encodeURIComponent(candidateName)}`);
  }

  // ===== Analytics =====

  async getAnalyticsSummary(candidateName) {
    return this.request(
      `/analytics/summary?candidate_name=${encodeURIComponent(candidateName)}`
    );
  }

  async getCategoryAnalytics(candidateName) {
    return this.request(
      `/analytics/by-category?candidate_name=${encodeURIComponent(candidateName)}`
    );
  }

  async getDifficultyAnalytics(candidateName) {
    return this.request(
      `/analytics/by-difficulty?candidate_name=${encodeURIComponent(candidateName)}`
    );
  }

  // ===== Admin =====

  async getAdminStats() {
    return this.request('/admin/stats');
  }

  async listAllQuestions() {
    return this.request('/admin/questions');
  }

  async generateQuestions() {
    return this.request('/admin/questions/generate', {
      method: 'POST',
    });
  }
}

export const apiService = new APIService();

export default apiService;
