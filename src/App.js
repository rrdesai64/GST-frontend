import config from '@/utils/config'
import hljs from 'highlight.js'
import marked from 'marked'


// Configuration from environment variables
const config = {
  API_KEY: import.meta.env.VITE_API_KEY,
  API_ENDPOINT: import.meta.env.VITE_API_ENDPOINT,
  RATE_LIMIT: parseInt(import.meta.env.VITE_RATE_LIMIT),
  MAX_FILE_SIZE: parseInt(import.meta.env.VITE_MAX_FILE_SIZE) * 1024 * 1024,
  MAX_HISTORY: parseInt(import.meta.env.VITE_MAX_HISTORY),
  DEFAULT_MESSAGE: "Hello! I'm Gemini. How can I help you today?"
}

const App = {
  // DOM Elements
  elements: {
    chatMessages: null,
    messageInput: null,
    sendButton: null,
    typingIndicator: null,
    fileUpload: null,
    fileUploadButton: null,
    themeToggle: null,
    themeIcon: null,
    errorMessage: null,
    rateLimitMessage: null
  },

  // State
  state: {
    conversationHistory: [],
    currentFile: null,
    requestQueue: [],
    isDarkMode: false,
    HISTORY_KEY: 'gemini_chat_history',
    THEME_KEY: 'gemini_chat_theme'
  },

  // Initialize the app
  init() {
    this.cacheDOM()
    this.loadThemePreference()
    this.loadConversationHistory()
    this.bindEvents()
    
    if (this.state.conversationHistory.length === 0) {
      this.addMessage('bot', config.DEFAULT_MESSAGE)
    }
  },

  // Cache DOM elements
  cacheDOM() {
    this.elements.chatMessages = document.getElementById('chat-messages')
    this.elements.messageInput = document.getElementById('message-input')
    this.elements.sendButton = document.getElementById('send-button')
    this.elements.typingIndicator = document.getElementById('typing-indicator')
    this.elements.fileUpload = document.getElementById('file-upload')
    this.elements.fileUploadButton = document.getElementById('file-upload-button')
    this.elements.themeToggle = document.getElementById('theme-toggle')
    this.elements.themeIcon = document.getElementById('theme-icon')
    this.elements.errorMessage = document.getElementById('error-message')
    this.elements.rateLimitMessage = document.getElementById('rate-limit-message')
  },

  // Event bindings
  bindEvents() {
    this.elements.sendButton.addEventListener('click', () => this.sendMessage())
    this.elements.messageInput.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') this.sendMessage()
    })
    this.elements.fileUploadButton.addEventListener('click', () => this.elements.fileUpload.click())
    this.elements.fileUpload.addEventListener('change', (e) => this.handleFileUpload(e))
    this.elements.themeToggle.addEventListener('click', () => this.toggleTheme())
  },

  // Rest of your methods (addMessage, sendMessage, etc.) go here
  // ... (Include all the methods from your original implementation)
}

export default App