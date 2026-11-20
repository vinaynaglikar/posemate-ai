import { POSE_DATABASE } from '../data/poses';
import { PoseItem, UserPreferences } from '../types';

export interface ChatProviderConfig {
  endpoint?: string; // e.g. "https://api.openai.com/v1" or "http://localhost:11434/v1"
  apiKey?: string;
  model?: string;
}

export interface ChatMessagePayload {
  role: 'user' | 'assistant' | 'system';
  content: string;
}

export interface ChatProvider {
  isConfigured(): boolean;
  sendMessage(messages: ChatMessagePayload[]): Promise<string>;
}

const CONFIG_STORAGE_KEY = 'posemate_ai_chat_config';

/**
 * Optional OpenAI-compatible Chat Provider for local Ollama, OpenRouter, OpenAI or Gemini
 */
export class CustomChatProvider implements ChatProvider {
  public getConfig(): ChatProviderConfig {
    try {
      const raw = localStorage.getItem(CONFIG_STORAGE_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  }

  public saveConfig(config: ChatProviderConfig): void {
    try {
      localStorage.setItem(CONFIG_STORAGE_KEY, JSON.stringify(config));
    } catch (e) {
      console.warn('Could not save AI provider config:', e);
    }
  }

  public isConfigured(): boolean {
    const config = this.getConfig();
    return Boolean((config.endpoint && config.endpoint.trim()) || (config.apiKey && config.apiKey.trim()));
  }

  public async sendMessage(messages: ChatMessagePayload[]): Promise<string> {
    const config = this.getConfig();
    const endpoint = (config.endpoint || 'https://api.openai.com/v1').replace(/\/+$/, '');
    const model = config.model || 'gpt-4o-mini';

    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
    };
    if (config.apiKey) {
      headers['Authorization'] = `Bearer ${config.apiKey.trim()}`;
    }

    const systemPrompt = `You are PoseMate AI, an expert photography pose coach and creative portrait director.
You help users look confident, natural, and flattering in photos.
Provide concise, practical posing tips, body arrangement advice (hands, shoulders, head tilt), and camera angles.`;

    const formattedMessages = [
      { role: 'system', content: systemPrompt },
      ...messages.slice(-6),
    ];

    const response = await fetch(`${endpoint}/chat/completions`, {
      method: 'POST',
      headers,
      body: JSON.stringify({
        model,
        messages: formattedMessages,
        temperature: 0.7,
        max_tokens: 350,
      }),
    });

    if (!response.ok) {
      throw new Error(`AI Provider returned HTTP ${response.status}: ${response.statusText}`);
    }

    const data = await response.json();
    const reply = data.choices?.[0]?.message?.content;
    if (!reply) {
      throw new Error('Invalid response structure from AI endpoint');
    }
    return reply;
  }
}

export const customChatProvider = new CustomChatProvider();

/**
 * Intelligent Scoring-based Pose Recommender & Offline Assistant
 */
export class AIConversationService {
  /**
   * Score every pose in the database against the user query
   */
  public scorePoses(query: string, userPrefs?: UserPreferences): { pose: PoseItem; score: number }[] {
    const q = query.toLowerCase();
    const terms = q.split(/[\s,.-]+/).filter((t) => t.length > 2);

    return POSE_DATABASE.map((pose) => {
      let score = 0;

      // 1. Keyword search across name, category, vibe, description
      const nameLower = pose.name.toLowerCase();
      const catLower = pose.category.toLowerCase();
      const vibeLower = pose.vibe.toLowerCase();
      const descLower = pose.description.toLowerCase();

      terms.forEach((term) => {
        if (nameLower.includes(term)) score += 15;
        if (catLower.includes(term)) score += 12;
        if (vibeLower.includes(term)) score += 8;
        if (descLower.includes(term)) score += 6;

        if (pose.tags.some((tag) => tag.toLowerCase().includes(term))) score += 10;
        if (pose.styles.some((st) => st.toLowerCase().includes(term))) score += 8;
        if (pose.sceneCompat.some((sc) => sc.toLowerCase().includes(term))) score += 10;
      });

      // 2. Specific intent mappings
      if ((q.includes('hand') || q.includes('pocket') || q.includes('awkward')) && pose.tags.includes('hands')) {
        score += 25;
      }
      if ((q.includes('sit') || q.includes('chair') || q.includes('bench')) && pose.mobilityLevel === 'Seated') {
        score += 25;
      }
      if ((q.includes('walk') || q.includes('stride') || q.includes('motion')) && pose.tags.includes('motion')) {
        score += 20;
      }
      if ((q.includes('couple') || q.includes('two') || q.includes('partner')) && pose.category === 'Couples & Duo') {
        score += 30;
      }
      if ((q.includes('bike') || q.includes('motorcycle') || q.includes('wall') || q.includes('lean')) && pose.suitableElements?.includes('wall')) {
        score += 20;
      }
      if ((q.includes('corporate') || q.includes('linkedin') || q.includes('work')) && pose.category === 'Professional & Corporate') {
        score += 25;
      }
      if ((q.includes('beach') || q.includes('sea') || q.includes('ocean')) && pose.category === 'Beach & Outdoor') {
        score += 25;
      }
      if ((q.includes('cafe') || q.includes('coffee') || q.includes('restaurant')) && pose.category === 'Cafe & Dining') {
        score += 25;
      }

      // 3. User Mobility preferences
      if (userPrefs?.preferredMobility && userPrefs.preferredMobility !== 'All') {
        if (pose.mobilityLevel === userPrefs.preferredMobility) {
          score += 15;
        }
      }

      return { pose, score };
    }).sort((a, b) => b.score - a.score);
  }

  /**
   * Generate an intelligent reply either via external ChatProvider (if configured)
   * or via the deterministic scoring recommender fallback.
   */
  public async generateReplyAsync(
    userPrompt: string,
    history: ChatMessagePayload[] = [],
    userPrefs?: UserPreferences
  ): Promise<{ text: string; suggestedPose?: PoseItem }> {
    // If user configured a custom AI endpoint, try calling it
    if (customChatProvider.isConfigured()) {
      try {
        const text = await customChatProvider.sendMessage([
          ...history,
          { role: 'user', content: userPrompt },
        ]);
        const ranked = this.scorePoses(userPrompt, userPrefs);
        const topPose = ranked[0]?.score > 12 ? ranked[0].pose : undefined;
        return { text, suggestedPose: topPose };
      } catch (err) {
        console.warn('Custom AI Chat provider failed, falling back to local recommender:', err);
      }
    }

    // Default: Fast, deterministic offline scoring recommender
    return this.generateReply(userPrompt, userPrefs);
  }

  /**
   * Synchronous offline recommender
   */
  public generateReply(
    userPrompt: string,
    userPrefs?: UserPreferences
  ): { text: string; suggestedPose?: PoseItem } {
    const ranked = this.scorePoses(userPrompt, userPrefs);
    const topMatch = ranked[0];
    const topPose = topMatch?.score > 8 ? topMatch.pose : POSE_DATABASE[0];

    const q = userPrompt.toLowerCase();

    // Contextual responses tailored with specific body placement and camera advice
    if (q.includes('motorcycle') || q.includes('bike')) {
      return {
        text: `For motorcycle photography, avoid stiff poses. I recommend **"${topPose.name}"**. Stand at a 45° angle to the front tire, cross your outside ankle, and rest one forearm lightly on the handlebars or seat. Check our **"Scan Surroundings"** tab to capture your bike for custom poses!`,
        suggestedPose: topPose,
      };
    }

    if (q.includes('hand') || q.includes('awkward') || q.includes('stiff')) {
      return {
        text: `The secret to natural hands: give them something to touch! With **"${topPose.name}"**, hook just your thumb in your pocket or loop a finger through your belt loop. Keep the rest of your fingers relaxed and curved, not clenched.`,
        suggestedPose: topPose,
      };
    }

    if (q.includes('sit') || q.includes('bench') || q.includes('chair') || q.includes('stairs')) {
      return {
        text: `When seated, never sit all the way back into the chair—perch on the front third of the seat. For **"${topPose.name}"**, extend one leg forward to elongate your lines and rest your elbow on your knee or armrest.`,
        suggestedPose: topPose,
      };
    }

    if (q.includes('corporate') || q.includes('linkedin') || q.includes('professional') || q.includes('work')) {
      return {
        text: `For a powerful professional portrait, **"${topPose.name}"** balances confidence and warmth. Angle your shoulders 25° away from the lens, pull your chin forward slightly to define your jawline, and keep a soft, approachable expression.`,
        suggestedPose: topPose,
      };
    }

    if (topMatch && topMatch.score > 15) {
      return {
        text: `Based on your request, **"${topPose.name}"** is an ideal match! ${topPose.description}
\n\n**Quick Direction:**
• **Body:** ${topPose.bodyArrangement.head}; ${topPose.bodyArrangement.shoulders}
• **Hands:** ${topPose.bodyArrangement.armsAndHands}
• **Camera Advice:** ${topPose.cameraAdvice.angle}, shot from ${topPose.cameraAdvice.height}.`,
        suggestedPose: topPose,
      };
    }

    return {
      text: `Try **"${topPose.name}"** (${topPose.category})! It creates effortless visual lines: ${topPose.description}
\n\nTap the button below to load it into the Live Camera Coach with real-time alignment guides.`,
      suggestedPose: topPose,
    };
  }

  public getInitialGreeting(): {
    id: string;
    sender: 'assistant';
    text: string;
    timestamp: number;
    quickActions: string[];
  } {
    return {
      id: 'welcome-msg',
      sender: 'assistant',
      text: `Hello! I'm your **PoseMate AI Coach**. I'm here to help you feel confident, relaxed, and natural in front of any camera.\n\nTell me: where are you taking photos, what are you wearing, or how are you feeling?`,
      timestamp: Date.now(),
      quickActions: [
        '☕ Cafe & Coffee pose',
        '🙌 What do I do with hands?',
        '🏙️ Street & Wall lean',
        '💼 LinkedIn portrait',
        '🛋️ Seated & Gentle pose',
        '🏖️ Beach & Sunset',
      ],
    };
  }
}

export const aiConversation = new AIConversationService();
