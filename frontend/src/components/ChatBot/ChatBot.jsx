import { useState, useRef, useEffect } from 'react';

const ChatBot = ({ onAddTodo, onUpdateTodo, todos }) => {
  const [messages, setMessages] = useState([
    { id: 1, text: "Hello! I'm your AI assistant for managing tasks. You can ask me to add, update, or manage your tasks.", sender: 'bot' }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const processMessage = async (userMessage) => {
    setIsProcessing(true);

    // Simulate AI processing with a timeout
    await new Promise(resolve => setTimeout(resolve, 1000));

    let botResponse = '';

    // Enhanced natural language processing with more flexible patterns
    const lowerMsg = userMessage.toLowerCase().trim();

    // Check for task creation commands - more flexible patterns
    const createPatterns = [
      /\b(add|create|make|new|put|set)\s+(up\s+)?(a\s+)?(\w+\s+)*?(task|todo|thing|item|note|remind|homework|assignment|job|chores?)\b/i,
      /\b(i\s+need|gotta|got\s+to|must|have\s+to|should|want\s+to|need\s+to)\s+(do|finish|complete|buy|get|make|write|call|send|read|watch|prepare|clean|cook|go|visit|call|order|pick|drop|take)\b/i,
      /\b(remind\s+me|tell\s+me|help\s+me)\s+to\b/i,
      /\b(listen|ok|okay|sure|cool|great)\s+(i\s+will|i\s+need|gotta|got\s+to|must|should|want\s+to|need\s+to)\s+(do|finish|buy|get|make|write|call|send|read|watch|prepare|clean|cook|go|visit|call|order|pick|drop|take)\b/i
    ];

    const updatePatterns = [
      /\b(mark|set|make|change|update|toggle)\s+(as\s+)?(complete|done|finished|completed)\b/i,
      /\b(mark|set|make|change|update|toggle)\s+(as\s+)?(incomplete|not\s+done|not\s+finished|pending|open)\b/i,
      /\b(complete|finish|done|finished)\s+(my\s+)?(.+?)\s+(task|todo|thing|item)\b/i,
      /\b(uncomplete|undo|reopen|not\s+done|incomplete)\s+(my\s+)?(.+?)\s+(task|todo|thing|item)\b/i
    ];

    // Check if it's a task creation request
    let isCreationRequest = false;
    for (const pattern of createPatterns) {
      if (pattern.test(lowerMsg)) {
        isCreationRequest = true;
        break;
      }
    }

    // Check if it's an update request
    let isUpdateRequest = false;
    for (const pattern of updatePatterns) {
      if (pattern.test(lowerMsg)) {
        isUpdateRequest = true;
        break;
      }
    }

    if (isCreationRequest || lowerMsg.includes('add ') || lowerMsg.includes('create ') || lowerMsg.includes('new ')) {
      // Extract task title using more flexible patterns
      let title = '';

      // Pattern 1: Direct task creation
      const directMatch = userMessage.match(/(?:add|create|make|new|put|set\s+up)\s+(?:a\s+|the\s+|an\s+)?(.+?)(?:\s+for\s+me|\s+please|\s+now|\.|!|\?|$)/i);
      if (directMatch && directMatch[1]) {
        title = directMatch[1].trim();
      }

      // Pattern 2: Need-based creation (I need to..., gotta..., etc.)
      if (!title) {
        const needMatch = userMessage.match(/(?:i\s+need|gotta|got\s+to|must|have\s+to|should|want\s+to|need\s+to|i\s+have\s+to)\s+(do|finish|complete|buy|get|make|write|call|send|read|watch|prepare|clean|cook|go|visit|order|pick|drop|take)\s+(.+?)(?:\s+today|tomorrow|later|soon|\.|!|\?|$)/i);
        if (needMatch && needMatch[2]) {
          title = `to ${needMatch[1]} ${needMatch[2]}`.trim();
        } else {
          const needMatch2 = userMessage.match(/(?:i\s+need|gotta|got\s+to|must|have\s+to|should|want\s+to|need\s+to)\s+(.+?)(?:\s+today|tomorrow|later|soon|\.|!|\?|$)/i);
          if (needMatch2 && needMatch2[1]) {
            title = needMatch2[1].trim();
          }
        }
      }

      // Pattern 3: Simple task extraction
      if (!title) {
        const simpleMatch = userMessage.match(/(?:add|create|make|new|put|set\s+up)\s+(.+?)(?:\s+for\s+me|please|now|\.|!|\?|$)/i);
        if (simpleMatch && simpleMatch[1]) {
          title = simpleMatch[1].trim();
        }
      }

      // Pattern 4: Just extract anything that looks like a task
      if (!title && !/\b(hi|hello|hey|help|what|how|who|when|where|why|can|could|would|should)\b/.test(lowerMsg)) {
        // Remove common prefixes and extract the main task
        let tempTitle = userMessage.replace(/^(add|create|make|new|put|set\s+up)\s+/, '');
        tempTitle = tempTitle.replace(/^(i\s+need|gotta|got\s+to|must|have\s+to|should|want\s+to|need\s+to)\s+/, '');
        tempTitle = tempTitle.replace(/\s+(for\s+me|please|now|today|tomorrow|later|this\s+week|this\s+month)$/, '');

        if (tempTitle.length > 0 && tempTitle.length < 100) { // Reasonable task length
          title = tempTitle.trim();
        }
      }

      // Final fallback - if still no title, try to extract from the entire message
      if (!title && userMessage.split(' ').length >= 2) {
        // Look for action verbs and make a task
        const actionWords = ['buy', 'get', 'make', 'write', 'call', 'send', 'read', 'watch', 'prepare', 'clean', 'cook', 'go', 'visit', 'order', 'pick', 'drop', 'take', 'finish', 'complete'];
        for (const word of actionWords) {
          if (lowerMsg.includes(word)) {
            title = userMessage.trim();
            break;
          }
        }
      }

      if (title) {
        // Clean up the title
        title = title.replace(/\s+/g, ' ').trim();
        if (title.endsWith('.') || title.endsWith('!') || title.endsWith('?')) {
          title = title.slice(0, -1);
        }

        const newTodo = {
          title: title.charAt(0).toUpperCase() + title.slice(1), // Capitalize first letter
          description: `Added via chatbot: "${userMessage}"`,
          due_date: null,
          priority: 'medium',
          is_completed: false
        };

        await onAddTodo(newTodo);
        botResponse = `✅ Great! I've added "${title}" to your task list.`;
      } else {
        botResponse = "I'd love to help you add a task! Could you tell me what you'd like to add? For example: 'Buy groceries' or 'Call mom'";
      }
    }

    // Check if it's an update request
    else if (isUpdateRequest || /\b(complete|finish|done|finished|mark|set|make|tick|check|unchecked|uncheck|cross|uncross|complete|incomplete|not\s+done|undo|reopen|revert)\b/.test(lowerMsg)) {
      // Find a task to update based on keywords in the message
      let taskKeyword = '';

      // Extract potential task keywords from the message using multiple strategies
      // Strategy 1: Look for patterns like "mark [task] as done", "complete [task]", etc.
      const taskMatch = userMessage.match(/(?:mark|set|make|change|update|toggle|complete|finish|done|finished|uncomplete|undo|reopen|not\s+done|incomplete|tick|check|cross)\s+(?:the\s+)?(.+?)\s+(?:as\s+)?(?:complete|done|finished|incomplete|not\s+done|not\s+finished|pending|open|as\s+complete|as\s+done|as\s+finished|as\s+incomplete|as\s+not\s+done|completed|marked|ticked|checked|crossed)/i);
      if (taskMatch && taskMatch[1]) {
        taskKeyword = taskMatch[1].toLowerCase().trim();
      }

      // Strategy 2: Look for patterns like "[task] as done", "[task] complete", etc.
      if (!taskKeyword) {
        const reverseMatch = userMessage.match(/(.+?)\s+(?:as\s+)?(?:complete|done|finished|incomplete|not\s+done|not\s+finished|pending|open|completed|marked|ticked|checked|crossed|unchecked|uncrossed)/i);
        if (reverseMatch && reverseMatch[1]) {
          taskKeyword = reverseMatch[1].replace(/(the|a|an)\s*/gi, '').trim();
        }
      }

      // Strategy 3: Look for patterns around "this" or "it"
      if (!taskKeyword) {
        const thisMatch = userMessage.match(/(this|it|that)\s+(.+?)\s+(?:as\s+)?(?:complete|done|finished|incomplete|not\s+done|not\s+finished)/i);
        if (thisMatch && thisMatch[2]) {
          // If user said "this task" or "this", try to find the most recent or relevant task
          taskKeyword = thisMatch[2].replace(/(task|one|it)\s*/gi, '').toLowerCase().trim();
        }
      }

      // Strategy 4: Look for patterns like "the [adjective] task" (e.g., "the shopping task", "the homework")
      if (!taskKeyword) {
        const articleMatch = userMessage.match(/(?:the|my)\s+(.+?)\s+(?:task|todo|one|it|that)/i);
        if (articleMatch && articleMatch[1]) {
          taskKeyword = articleMatch[1].toLowerCase().trim();
        }
      }

      let matchingTask = null;

      // If user refers to "this" or "that", try to find the most recent task
      if (taskKeyword && /\b(this|that|it)\b/.test(taskKeyword)) {
        // Get the most recently added task (the one with the latest created_at or updated_at)
        if (todos.length > 0) {
          matchingTask = [...todos].sort((a, b) => new Date(b.created_at || b.updated_at || 0) - new Date(a.created_at || a.updated_at || 0))[0];
        }
      } else if (taskKeyword) {
        // First try exact match
        matchingTask = todos.find(todo =>
          todo.title.toLowerCase().includes(taskKeyword) ||
          todo.description?.toLowerCase().includes(taskKeyword)
        );

        // If no exact match, try partial matches with common words
        if (!matchingTask) {
          const normalizedKeyword = taskKeyword.replace(/\s+/g, '');
          matchingTask = todos.find(todo =>
            todo.title.toLowerCase().replace(/\s+/g, '').includes(normalizedKeyword) ||
            (todo.description && todo.description.toLowerCase().replace(/\s+/g, '').includes(normalizedKeyword))
          );
        }

        // If still no match, try fuzzy matching
        if (!matchingTask) {
          // Look for tasks that contain most words from the keyword
          const keywordWords = taskKeyword.split(/\s+/).filter(word => word.length > 2);
          if (keywordWords.length > 0) {
            for (const todo of todos) {
              const titleWords = todo.title.toLowerCase().split(/\s+/);
              const matches = keywordWords.filter(kw =>
                titleWords.some(tw => tw.includes(kw) || kw.includes(tw))
              ).length;

              if (matches >= Math.max(1, Math.floor(keywordWords.length / 2))) {
                matchingTask = todo;
                break;
              }
            }
          }
        }
      }

      // If still no match, try to match based on common task words
      if (!matchingTask && !taskKeyword) {
        // Look for tasks that contain action words from the message
        const messageWords = lowerMsg.split(/\s+/);
        for (const word of messageWords) {
          // Skip common function words
          if (['mark', 'set', 'make', 'change', 'update', 'toggle', 'complete', 'finish', 'done', 'finished', 'as', 'the', 'a', 'an', 'and', 'or', 'but', 'in', 'on', 'at', 'to', 'for', 'of', 'with', 'by'].includes(word.toLowerCase())) {
            continue;
          }

          const potentialTask = todos.find(todo =>
            todo.title.toLowerCase().includes(word) ||
            (todo.description && todo.description.toLowerCase().includes(word))
          );
          if (potentialTask) {
            matchingTask = potentialTask;
            break;
          }
        }
      }

      if (matchingTask) {
        // Determine what to update based on the message
        let shouldComplete = false;
        let shouldUncomplete = false;

        // Check for completion indicators
        const completeIndicators = [
          /\b(complete|finish|done|finished|completed|marked|ticked|checked|crossed)\b/,
          /\b(as\s+)?(complete|done|finished)\b/,
          /\b(done|finished)\b/
        ];

        // Check for uncompletion indicators
        const uncompleteIndicators = [
          /\b(incomplete|not\s+done|not\s+finished|pending|open|uncomplete|undo|reopen|revert|unchecked|uncrossed|unmarked)\b/,
          /\b(as\s+)?(incomplete|not\s+done|not\s+finished|pending|open)\b/
        ];

        for (const pattern of completeIndicators) {
          if (pattern.test(lowerMsg)) {
            shouldComplete = true;
            break;
          }
        }

        for (const pattern of uncompleteIndicators) {
          if (pattern.test(lowerMsg)) {
            shouldUncomplete = true;
            break;
          }
        }

        // If neither is set, try to infer from context
        if (!shouldComplete && !shouldUncomplete) {
          // If the message contains both positive and negative terms, default to complete
          const hasPositive = /\b(complete|done|finish|finished|completed|marked|ticked|checked)\b/.test(lowerMsg);
          const hasNegative = /\b(not|incomplete|pending|open|un|revert|undo)\b/.test(lowerMsg);

          if (hasPositive && !hasNegative) {
            shouldComplete = true;
          } else if (hasNegative && !hasPositive) {
            shouldUncomplete = true;
          } else {
            // Default to complete if it seems like a completion request
            shouldComplete = true;
          }
        }

        if (shouldComplete) {
          await onUpdateTodo({
            ...matchingTask,
            is_completed: true,
            description: matchingTask.description || ''
          });
          botResponse = `✅ Perfect! I've marked "${matchingTask.title}" as complete.`;
        } else if (shouldUncomplete) {
          await onUpdateTodo({
            ...matchingTask,
            is_completed: false,
            description: matchingTask.description || ''
          });
          botResponse = `🔄 Okay! I've marked "${matchingTask.title}" as incomplete.`;
        } else {
          // Generic update
          await onUpdateTodo({
            ...matchingTask,
            description: `${matchingTask.description || ''} Updated via chatbot: "${userMessage}"`
          });
          botResponse = `✅ Got it! I've updated "${matchingTask.title}".`;
        }
      } else {
        botResponse = "I couldn't find that task. Could you tell me the exact name? Or you can say 'mark the first task as done' or 'complete the shopping task'";
      }
    }

    // Handle help requests
    else if (lowerMsg.includes('help') || lowerMsg.includes('what can you do') || lowerMsg.includes('how')) {
      botResponse = `I'm here to help! 🤝\n\nYou can ask me to:\n• Add a task: "Buy milk" or "Finish report"\n• Complete a task: "Mark 'buy milk' as done" or "Complete the report"\n• Just start typing naturally - I'll figure out what you mean!`;
    }

    // Handle greetings
    else if (lowerMsg.includes('hello') || lowerMsg.includes('hi') || lowerMsg.includes('hey') || lowerMsg.includes('yo')) {
      botResponse = "👋 Hi there! What would you like to do with your tasks today?";
    }

    // Handle requests to see tasks
    else if (lowerMsg.includes('show') && lowerMsg.includes('task')) {
      if (todos.length > 0) {
        const taskTitles = todos.map(todo => `• ${todo.title}${todo.is_completed ? ' (✓)' : ''}`).join('\n');
        botResponse = `Here are your tasks:\n${taskTitles}`;
      } else {
        botResponse = "You don't have any tasks yet. Want to add one?";
      }
    }

    // Default response
    else {
      // Try to detect if user is trying to add a task even without explicit commands
      if (userMessage.split(' ').length >= 2 && !/\b(how|what|who|when|where|why|can|could|would|should|is|are|do|does|did|will|would|have|has|had)\b/.test(lowerMsg)) {
        // This looks like a task - try to add it
        let potentialTask = userMessage.trim();

        // Clean up punctuation
        if (potentialTask.endsWith('.') || potentialTask.endsWith('!') || potentialTask.endsWith('?')) {
          potentialTask = potentialTask.slice(0, -1);
        }

        // Check if it's a reasonable task length
        if (potentialTask.length > 2 && potentialTask.length < 100) {
          const newTodo = {
            title: potentialTask.charAt(0).toUpperCase() + potentialTask.slice(1),
            description: `Added via chatbot: "${userMessage}"`,
            due_date: null,
            priority: 'medium',
            is_completed: false
          };

          await onAddTodo(newTodo);
          botResponse = `✅ Got it! I've added "${potentialTask}" to your list.`;
        } else {
          botResponse = `I'm here to help! You can just tell me what to do, like "Buy groceries" or "Mark the shopping as done"`;
        }
      } else {
        botResponse = `I'm here to help! You can just tell me what to do, like "Buy groceries" or "Mark the shopping as done"`;
      }
    }

    setIsProcessing(false);
    return botResponse;
  };

  const handleSend = async () => {
    if (!inputValue.trim()) return;

    const userMessage = inputValue.trim();
    setInputValue('');

    // Add user message
    setMessages(prev => [...prev, { id: Date.now(), text: userMessage, sender: 'user' }]);

    // Process and get bot response
    const botResponse = await processMessage(userMessage);

    // Add bot response
    setMessages(prev => [...prev, { id: Date.now() + 1, text: botResponse, sender: 'bot' }]);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="bg-gray-900 border border-gray-800 rounded-xl h-[500px] flex flex-col">
      {/* Chat Header */}
      <div className="bg-gray-800 border-b border-gray-700 p-4 rounded-t-xl">
        <div className="flex items-center">
          <div className="w-3 h-3 bg-green-500 rounded-full mr-3"></div>
          <h3 className="font-semibold text-white">AI Task Assistant</h3>
        </div>
      </div>

      {/* Messages Container */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-900">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-xs lg:max-w-md px-4 py-3 rounded-lg ${
                message.sender === 'user'
                  ? 'bg-indigo-600 text-white'
                  : 'bg-gray-800 text-gray-100 border border-gray-700'
              }`}
            >
              <p className="whitespace-pre-wrap">{message.text}</p>
            </div>
          </div>
        ))}
        {isProcessing && (
          <div className="flex justify-start">
            <div className="bg-gray-800 text-gray-100 max-w-xs lg:max-w-md px-4 py-3 rounded-lg border border-gray-700">
              <div className="flex space-x-1">
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="p-4 border-t border-gray-800 bg-gray-900">
        <div className="flex space-x-2">
          <textarea
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Type a message to add or update tasks..."
            className="flex-1 bg-gray-800 border border-gray-700 rounded-lg p-3 resize-none h-12 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
            disabled={isProcessing}
          />
          <button
            onClick={handleSend}
            disabled={isProcessing || !inputValue.trim()}
            className="btn btn-primary px-6 py-2 text-sm font-medium"
          >
            Send
          </button>
        </div>
        <p className="text-xs text-gray-500 mt-2">
          Example: "Buy groceries" or "Mark grocery as done" - just type naturally!
        </p>
      </div>
    </div>
  );
};

export default ChatBot;