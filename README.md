# LearnThatMath

A free, open-source algebra learning platform with AI-powered personalized feedback. No login required!

## Features

### 🎯 Interactive Learning
- **Procedural Problem Generation**: Infinite unique practice problems across multiple algebra topics
- **Step-by-Step Error Detection**: Visual analysis showing exactly where you went wrong
- **Immediate Feedback**: Get instant validation on your answers with detailed explanations
- **Progress Tracking**: Monitor your performance throughout each session

### 🤖 AI-Powered Tutoring
- **Session Analysis**: After 10 questions, Claude AI analyzes your performance
- **Personalized Feedback**: Get 1-3 sentence insights on strengths and areas to improve
- **Interactive Chat**: Ask the AI tutor anything about your learning
- **Smart Recommendations**: Get course suggestions based on your performance

### 📚 Available Courses
- Simplifying Equations
- Solving Linear Equations
- Systems of Equations
- Quadratic Equations

### 🛠️ Easy Course Management
- Simple admin panel for adding new courses
- No database setup required - courses stored in JSON
- Toggle courses on/off without deleting them
- Course creation is as simple as filling out a form

## Quick Start

### Prerequisites
- Node.js 18+
- npm or yarn
- Claude API key from [console.anthropic.com](https://console.anthropic.com/)

### Installation

1. Clone the repository:
```bash
git clone https://github.com/yourusername/LearnThatMath.git
cd LearnThatMath
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.local.example .env.local
```

4. Add your Claude API key to `.env.local`:
```
ANTHROPIC_API_KEY=your_actual_api_key_here
```

5. Run the development server:
```bash
npm run dev
```

6. Open [http://localhost:3000](http://localhost:3000) in your browser

## Usage

### For Students
1. Go to the home page
2. Browse available courses
3. Click on any course to start learning
4. Answer questions and get immediate feedback
5. After 10 questions, the AI tutor appears with personalized insights
6. Ask the AI tutor questions anytime about your learning

### For Admins
1. Navigate to `/admin`
2. Click "Add New Course"
3. Fill in course details (ID auto-generates from title)
4. Click "Save Course"
5. Copy the JSON from the browser console
6. Paste into `data/courses.json`
7. Refresh to see your new course live!

## How It Works

### Problem Generation
The `ProblemGenerator` class creates unique math problems for each course type:
- **Simplifying Equations**: Combines like terms with varying coefficients
- **Linear Equations**: Generates solvable ax + b = c equations
- **Systems**: Creates consistent 2x2 systems
- **Quadratics**: Builds factorable quadratic equations

### Error Detection
The `AnswerValidator` analyzes wrong answers to determine:
- Which solution step the student reached
- Whether it's a sign error or coefficient error
- Provides targeted feedback for common mistakes
- Generates visual progress graphs showing where errors occurred

### AI Integration
Two API endpoints power the AI features:
- `/api/ai-feedback`: Analyzes session data and provides summary after 10 questions
- `/api/ai-chat`: Handles ongoing conversation with personalized context

## Project Structure

```
LearnThatMath/
├── app/                    # Next.js app directory
│   ├── api/               # API routes for AI integration
│   ├── course/[courseId]/ # Dynamic course pages
│   ├── admin/             # Admin panel
│   └── page.tsx           # Home page
├── components/            # React components
│   ├── QuestionCard.tsx   # Question display and input
│   ├── ErrorGraph.tsx     # Visual error analysis
│   └── AIChat.tsx         # AI tutor chat interface
├── lib/                   # Core logic
│   ├── problemGenerator.ts # Question generation
│   ├── answerValidator.ts  # Answer checking
│   └── types.ts           # TypeScript types
└── data/                  # Course data
    └── courses.json       # Course definitions

```

## Technology Stack

- **Frontend**: Next.js 15, React 18, TypeScript, Tailwind CSS
- **Charts**: Recharts for error visualization
- **AI**: Anthropic Claude API (claude-3-5-sonnet)
- **Math**: mathjs for calculations

## Configuration

### Adding Support for New Math Topics

To add a new topic to the problem generator:

1. Add a new case in `lib/problemGenerator.ts`:
```typescript
case 'your-topic-id':
  return this.generateYourTopic(difficulty);
```

2. Implement the generation method:
```typescript
private generateYourTopic(difficulty: number): Question {
  // Your problem generation logic
}
```

3. Add the course to `data/courses.json` or use the admin panel

### Customizing AI Behavior

Edit the prompts in:
- `app/api/ai-feedback/route.ts` - Session summary prompts
- `app/api/ai-chat/route.ts` - Chat conversation prompts

## API Costs

The AI features use Claude 3.5 Sonnet. Approximate costs:
- Session feedback (after 10 questions): ~$0.005 per request
- Chat messages: ~$0.002 per message

You can monitor usage in the [Anthropic Console](https://console.anthropic.com/). The admin panel allows you to disable AI if needed.

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

MIT License - feel free to use this for your own learning platform!

## Support

For issues or questions, please open an issue on GitHub.

## Roadmap

- [ ] More math topics (geometry, calculus, etc.)
- [ ] Multi-language support
- [ ] Mobile app
- [ ] LaTeX rendering for complex equations
- [ ] Export progress reports
- [ ] Teacher dashboard for classroom use

---

Built with ❤️ for free math education
