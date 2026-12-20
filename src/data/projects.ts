export interface Project {
  id: string
  name: string
  tagline: string
  stack: string[]
  points: string[]
  /** Only set this when a public repo or demo exists. */
  link?: string
}

export const PROJECTS: Project[] = [
  {
    id: 'finance-manager',
    name: 'Smart Personal Finance Manager',
    tagline: 'Android app',
    stack: ['Java', 'Android Studio', 'SQLite'],
    points: [
      'Expense tracking, budget planning, goal-based savings and shared expense management.',
      'SQLite storage with full CRUD for expenses, budgets and savings records.',
      'PIN-based app security, Intent-based navigation, ListView with custom layouts.',
    ],
  },
  {
    id: 'videosync',
    name: 'VideoSync Controller',
    tagline: 'Chrome extension',
    stack: ['JavaScript', 'Chrome Extension API', 'HTML', 'CSS'],
    points: [
      'One dashboard to monitor and control video playback across several browser tabs.',
      'Content scripts and Chrome runtime messaging detect the active video and its events.',
      'Pauses the previous video when you switch tabs and resumes the last active one when the current one is paused.',
      'Manifest V3: background service worker, browser storage and tab management APIs.',
    ],
  },
  {
    id: 'topicguesser',
    name: 'TopicGuesser AI',
    tagline: 'Document classification',
    stack: ['Python', 'Flask', 'scikit-learn', 'NLP'],
    points: [
      'Predicts the most relevant category for an uploaded document.',
      'Text preprocessing and TF-IDF features feeding a machine learning pipeline.',
      'Trained and compared Logistic Regression and Naive Bayes, returning a confidence score.',
      'Web interface for uploads, live results and category-wise organisation.',
    ],
  },
]
