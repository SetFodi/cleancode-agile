"use client";

import { useState, useEffect, useRef } from "react";

// Chapter data with all the key concepts from Clean Code
const chapters = [
  {
    id: 1,
    title: "Clean Code",
    subtitle: "What & Why",
    icon: "✨",
    color: "#22d3ee",
    keyPoints: [
      "Clean code is elegant, efficient, and easy to read",
      "Bad code slows development to a crawl over time",
      "The Boy Scout Rule: Leave the campground cleaner than you found it",
      "Writing clean code requires discipline and practice",
    ],
    quote: {
      text: "Clean code always looks like it was written by someone who cares.",
      author: "Michael Feathers",
    },
    tips: [
      "Code is read 10x more than it's written",
      "Messy code compounds - it gets harder over time",
      "Professional developers write code that others can understand",
    ],
  },
  {
    id: 2,
    title: "Meaningful Names",
    subtitle: "Naming Things Right",
    icon: "🏷️",
    color: "#a78bfa",
    keyPoints: [
      "Use intention-revealing names that explain what and why",
      "Avoid disinformation - don't use misleading names",
      "Make meaningful distinctions - avoid noise words",
      "Use pronounceable and searchable names",
      "Class names should be nouns, method names should be verbs",
    ],
    codeExamples: [
      {
        bad: `int d; // elapsed time in days
int[] list1;
void doIt();`,
        good: `int elapsedTimeInDays;
int[] accountList;
void calculateMonthlyRevenue();`,
        explanation: "Names should reveal intent without needing comments",
      },
      {
        bad: `getUserInfo();
getClientData();
getClientRecord();`,
        good: `getUser();
// Only have ONE function that does this`,
        explanation: "Avoid meaningless distinctions between similar names",
      },
    ],
    tips: [
      "If you need a comment to explain a name, the name is bad",
      "Don't use hungarian notation (strName, intCount)",
      "Don't be afraid of long names - clarity beats brevity",
    ],
  },
  {
    id: 3,
    title: "Functions",
    subtitle: "Small & Focused",
    icon: "⚡",
    color: "#4ade80",
    keyPoints: [
      "Functions should be SMALL - 20 lines is pushing it",
      "Do ONE thing and do it well",
      "One level of abstraction per function",
      "Use descriptive names - don't be afraid of long names",
      "Ideal number of arguments: 0 (niladic) → 1 (monadic) → 2 (dyadic) → 3 (triadic, avoid)",
      "Avoid side effects - function should only do what its name says",
    ],
    codeExamples: [
      {
        bad: `function emailClients(clients) {
  clients.forEach(client => {
    const record = database.lookup(client);
    if (record.isActive()) {
      email(client);
    }
  });
}`,
        good: `function emailActiveClients(clients) {
  clients
    .filter(isActiveClient)
    .forEach(email);
}

function isActiveClient(client) {
  const record = database.lookup(client);
  return record.isActive();
}`,
        explanation: "Each function does exactly ONE thing at ONE level of abstraction",
      },
    ],
    tips: [
      "If you can extract a function from another function, you should",
      "Functions should have no side effects",
      "Prefer exceptions over error codes",
      "Don't use flag arguments - split into two functions",
    ],
  },
  {
    id: 4,
    title: "Comments",
    subtitle: "When & When Not",
    icon: "💬",
    color: "#fbbf24",
    keyPoints: [
      "Comments don't make up for bad code",
      "Express yourself in code, not comments",
      "Good comments: Legal, Informative, TODO, Warning",
      "Bad comments: Redundant, Misleading, Noise, Commented-out code",
      "Comments lie - code changes, comments often don't",
    ],
    codeExamples: [
      {
        bad: `// Check if employee is eligible for benefits
if ((employee.flags & HOURLY_FLAG) &&
    (employee.age > 65))`,
        good: `if (employee.isEligibleForBenefits())`,
        explanation: "The code should explain itself - no comment needed",
      },
      {
        bad: `// The name
String name;

// The version
String version;

// Default constructor
public MyClass() {}`,
        good: `String name;
String version;

public MyClass() {}`,
        explanation: "Noise comments add nothing and waste time",
      },
    ],
    tips: [
      "Don't comment out code - delete it (version control has it)",
      "Update comments when you update code",
      "If you feel compelled to write a comment, refactor first",
    ],
  },
  {
    id: 5,
    title: "Formatting",
    subtitle: "Visual Structure",
    icon: "📐",
    color: "#ec4899",
    keyPoints: [
      "Vertical formatting: newspaper metaphor (headline → details)",
      "Keep related concepts close together vertically",
      "Declare variables close to their usage",
      "Keep lines short (80-120 chars max)",
      "Use blank lines to separate concepts",
      "Team rules beat personal preferences",
    ],
    codeExamples: [
      {
        bad: `public class ReporterConfig {
private String className;
private List<Property> properties = new ArrayList<>();
public void addProperty(Property p) { properties.add(p); }
public String getClassName() { return className; }}`,
        good: `public class ReporterConfig {
  private String className;
  private List<Property> properties = new ArrayList<>();

  public void addProperty(Property property) {
    properties.add(property);
  }

  public String getClassName() {
    return className;
  }
}`,
        explanation: "Proper spacing and structure makes code scannable",
      },
    ],
    tips: [
      "Caller functions should be above callees",
      "Instance variables at the top of the class",
      "Use consistent formatting across the team",
    ],
  },
  {
    id: 6,
    title: "Objects & Data",
    subtitle: "Structures vs Objects",
    icon: "🧱",
    color: "#06b6d4",
    keyPoints: [
      "Objects hide data and expose behavior",
      "Data structures expose data and have no behavior",
      "Objects: easy to add new types, hard to add new behaviors",
      "Data structures: easy to add new behaviors, hard to add new types",
      "Law of Demeter: method should only call methods on its immediate friends",
    ],
    codeExamples: [
      {
        bad: `// Law of Demeter violation
output.getWriter().write(data);
ctxt.getOptions().getScratchDir().getAbsolutePath();`,
        good: `// Ask for what you need
output.write(data);
ctxt.getScratchFilePath();`,
        explanation: "Don't reach through objects to get to other objects",
      },
    ],
    tips: [
      "Avoid hybrid structures (half object, half data structure)",
      "Data Transfer Objects (DTOs) are pure data structures",
      "Active Records are DTOs with navigational methods",
    ],
  },
  {
    id: 7,
    title: "Error Handling",
    subtitle: "Graceful Failures",
    icon: "🛡️",
    color: "#f43f5e",
    keyPoints: [
      "Use exceptions, not return codes",
      "Write try-catch-finally first when handling errors",
      "Don't return null - throw exception or return special case",
      "Don't pass null - assert or throw exception early",
      "Create informative error messages",
    ],
    codeExamples: [
      {
        bad: `User user = getUser(id);
if (user != null) {
  Plan plan = user.getPlan();
  if (plan != null) {
    // do something
  }
}`,
        good: `try {
  User user = getUser(id);
  Plan plan = user.getPlan();
  // do something
} catch (UserNotFoundException e) {
  // handle missing user
}`,
        explanation: "Null checks clutter code - use exceptions for exceptional cases",
      },
    ],
    tips: [
      "Define exception classes by caller's needs",
      "Use the Special Case pattern instead of null",
      "Error handling is ONE thing - don't mix with logic",
    ],
  },
  {
    id: 8,
    title: "Boundaries",
    subtitle: "Third-Party Code",
    icon: "🔗",
    color: "#8b5cf6",
    keyPoints: [
      "Wrap third-party APIs to minimize dependency",
      "Write learning tests to understand external code",
      "Create adapters for code that doesn't exist yet",
      "Don't let external interfaces leak into your code",
    ],
    codeExamples: [
      {
        bad: `// Using Map directly everywhere
Map<Sensor> sensors = new HashMap();
Sensor s = sensors.get(sensorId);`,
        good: `// Wrapped in domain class
public class Sensors {
  private Map sensors = new HashMap();
  
  public Sensor getById(String id) {
    return (Sensor) sensors.get(id);
  }
}`,
        explanation: "Wrapping gives you control and makes changes easier",
      },
    ],
    tips: [
      "Learning tests help verify third-party library updates",
      "Use interfaces for code not yet written",
      "Keep boundaries clean and well-defined",
    ],
  },
  {
    id: 9,
    title: "Unit Tests",
    subtitle: "TDD & Testing",
    icon: "🧪",
    color: "#10b981",
    keyPoints: [
      "Three Laws of TDD: 1) Write failing test first, 2) Write just enough test, 3) Write just enough code",
      "Tests must be CLEAN - they're as important as production code",
      "One assert per test (ideally)",
      "F.I.R.S.T: Fast, Independent, Repeatable, Self-validating, Timely",
    ],
    codeExamples: [
      {
        bad: `@Test
public void testEverything() {
  // setup
  // test feature A
  // test feature B
  // test feature C
  // multiple asserts mixed together
}`,
        good: `@Test
public void shouldCalculateTaxForStandardRate() {
  Invoice invoice = new Invoice(100);
  assertEquals(20, invoice.calculateTax());
}

@Test
public void shouldCalculateTaxForReducedRate() {
  Invoice invoice = new Invoice(100, REDUCED);
  assertEquals(5, invoice.calculateTax());
}`,
        explanation: "Each test should test ONE concept clearly",
      },
    ],
    tips: [
      "Test code should be as clean as production code",
      "Dirty tests = no tests (they get abandoned)",
      "Tests enable refactoring without fear",
    ],
  },
  {
    id: 10,
    title: "Classes",
    subtitle: "Organization",
    icon: "📦",
    color: "#f59e0b",
    keyPoints: [
      "Classes should be SMALL - measured by responsibilities",
      "Single Responsibility Principle (SRP): one reason to change",
      "High cohesion: methods use most instance variables",
      "Open-Closed Principle: open for extension, closed for modification",
    ],
    codeExamples: [
      {
        bad: `class Employee {
  calculatePay();
  reportHours();
  saveToDatabase();
  generateReport();
  sendEmail();
}`,
        good: `class Employee { /* data */ }
class PayCalculator { calculatePay(e); }
class HourReporter { report(e); }
class EmployeeRepository { save(e); }`,
        explanation: "Each class has ONE responsibility and ONE reason to change",
      },
    ],
    tips: [
      "Organize for change - isolate what varies",
      "Use interfaces to invert dependencies",
      "Small classes with focused responsibility",
    ],
  },
  {
    id: 11,
    title: "Systems",
    subtitle: "Architecture",
    icon: "🏗️",
    color: "#64748b",
    keyPoints: [
      "Separate construction from use",
      "Use Dependency Injection",
      "Scale through modular concerns",
      "Use the simplest thing that works",
      "Defer decisions until the last responsible moment",
    ],
    tips: [
      "Main should build the system and hand it off",
      "Factories can abstract construction",
      "Cross-cutting concerns: logging, security, transactions",
    ],
  },
  {
    id: 12,
    title: "Emergence",
    subtitle: "Simple Design",
    icon: "🌱",
    color: "#84cc16",
    keyPoints: [
      "Kent Beck's 4 Rules of Simple Design (in order):",
      "1. Runs all the tests",
      "2. Contains no duplication",
      "3. Expresses intent clearly",
      "4. Minimizes classes and methods",
    ],
    tips: [
      "Tests give confidence to refactor",
      "Eliminate duplication mercilessly",
      "Be expressive - write for the reader",
      "Keep it as simple as possible",
    ],
  },
  {
    id: 13,
    title: "Concurrency",
    subtitle: "Parallel Code",
    icon: "⚙️",
    color: "#ef4444",
    keyPoints: [
      "Concurrency is HARD - keep it simple",
      "Keep concurrent code separate from other code",
      "Limit access to shared data",
      "Use copies of data when possible",
      "Keep synchronized sections small",
    ],
    tips: [
      "Know your execution models: Producer-Consumer, Readers-Writers",
      "Beware dependencies between synchronized methods",
      "Think about shut-down code early",
      "Test with more threads than processors",
    ],
  },
  {
    id: 14,
    title: "Smells & Heuristics",
    subtitle: "Code Smells",
    icon: "👃",
    color: "#eab308",
    keyPoints: [
      "Comments: Inappropriate, obsolete, redundant",
      "Environment: Build requires more than one step",
      "Functions: Too many arguments, flag arguments, dead functions",
      "General: Duplication, code at wrong abstraction level",
      "Names: Not descriptive, not at appropriate level",
    ],
    codeExamples: [
      {
        bad: `// Magic numbers
if (age > 21) { ... }
setTimeout(fn, 86400000);`,
        good: `const LEGAL_DRINKING_AGE = 21;
const ONE_DAY_MS = 24 * 60 * 60 * 1000;

if (age > LEGAL_DRINKING_AGE) { ... }
setTimeout(fn, ONE_DAY_MS);`,
        explanation: "Replace magic numbers with named constants",
      },
    ],
    tips: [
      "Dead code should be deleted",
      "Vertical separation: variables near usage",
      "Be consistent in naming and structure",
      "Follow the Principle of Least Surprise",
    ],
  },
];

// Quiz data
const quizzes = [
  {
    question: "How long should a function ideally be?",
    options: ["As long as needed", "20 lines max", "100+ lines is fine", "Exactly 50 lines"],
    correct: 1,
    explanation: "Robert Martin suggests functions should be small - ideally less than 20 lines.",
  },
  {
    question: "What is the ideal number of function arguments?",
    options: ["3-4 arguments", "0-2 arguments", "5+ for flexibility", "Doesn't matter"],
    correct: 1,
    explanation: "Zero (niladic) is best, then one (monadic), then two (dyadic). Three or more should be avoided.",
  },
  {
    question: "When should you write comments?",
    options: [
      "Always, to explain everything",
      "When code can't express the intent",
      "Never - code should be self-documenting",
      "Only for complex algorithms",
    ],
    correct: 1,
    explanation: "Comments should be used when code alone cannot express your intent. But first, try to make the code clearer.",
  },
  {
    question: "What does SRP stand for?",
    options: [
      "Single Return Principle",
      "Simple Refactoring Practice",
      "Single Responsibility Principle",
      "Standard Reuse Protocol",
    ],
    correct: 2,
    explanation: "Single Responsibility Principle - a class should have only one reason to change.",
  },
  {
    question: "What should you do with commented-out code?",
    options: ["Keep it for reference", "Delete it", "Move to a separate file", "Add more comments explaining it"],
    correct: 1,
    explanation: "Delete it! Version control systems store old code. Commented-out code just creates noise.",
  },
];

// Interactive code comparison component
function CodeComparison({ bad, good, explanation }: { bad: string; good: string; explanation: string }) {
  const [showGood, setShowGood] = useState(false);

  return (
    <div className="my-6">
      <div className="flex gap-2 mb-3">
        <button
          onClick={() => setShowGood(false)}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
            !showGood ? "bg-red-500/20 text-red-400 border border-red-500/50" : "bg-zinc-800 text-zinc-400"
          }`}
        >
          ❌ Bad Code
        </button>
        <button
          onClick={() => setShowGood(true)}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
            showGood ? "bg-green-500/20 text-green-400 border border-green-500/50" : "bg-zinc-800 text-zinc-400"
          }`}
        >
          ✅ Good Code
        </button>
      </div>
      <div className={`code-block p-4 ${showGood ? "code-good" : "code-bad"}`}>
        <pre className="text-sm overflow-x-auto">
          <code className={showGood ? "text-green-300" : "text-red-300"}>{showGood ? good : bad}</code>
        </pre>
      </div>
      <p className="text-sm text-zinc-400 mt-3 italic">💡 {explanation}</p>
    </div>
  );
}

// Quiz component
function Quiz({ quiz, index }: { quiz: typeof quizzes[0]; index: number }) {
  const [selected, setSelected] = useState<number | null>(null);
  const [revealed, setRevealed] = useState(false);

  const handleSelect = (optIndex: number) => {
    if (revealed) return;
    setSelected(optIndex);
    setRevealed(true);
  };

  return (
    <div className="interactive-card p-6 my-6">
      <p className="text-lg font-medium mb-4">
        <span className="text-cyan-400">Q{index + 1}:</span> {quiz.question}
      </p>
      <div className="space-y-3">
        {quiz.options.map((opt, i) => (
          <button
            key={i}
            onClick={() => handleSelect(i)}
            className={`quiz-option w-full text-left ${
              revealed ? (i === quiz.correct ? "correct" : selected === i ? "incorrect" : "") : ""
            }`}
          >
            <span className="mr-3 text-zinc-500">{String.fromCharCode(65 + i)}.</span>
            {opt}
            {revealed && i === quiz.correct && <span className="ml-2">✓</span>}
          </button>
        ))}
      </div>
      {revealed && (
        <p className="mt-4 text-sm text-zinc-400 bg-zinc-800/50 p-3 rounded-lg">
          <span className="text-cyan-400 font-medium">Explanation:</span> {quiz.explanation}
        </p>
      )}
    </div>
  );
}

// Expandable tip component
function TipCard({ tips }: { tips: string[] }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="bg-gradient-to-r from-violet-500/10 to-cyan-500/10 border border-violet-500/20 rounded-xl p-4 my-4">
      <button
        onClick={() => setExpanded(!expanded)}
        className="w-full flex justify-between items-center text-left"
      >
        <span className="font-medium text-violet-300">💡 Pro Tips</span>
        <span className={`transition-transform ${expanded ? "rotate-180" : ""}`}>▼</span>
      </button>
      {expanded && (
        <ul className="mt-4 space-y-2">
          {tips.map((tip, i) => (
            <li key={i} className="flex items-start gap-2 text-sm text-zinc-300">
              <span className="text-violet-400 mt-1">→</span>
              {tip}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

// Chapter section component
function ChapterSection({ chapter, isActive }: { chapter: typeof chapters[0]; isActive: boolean }) {
  return (
    <section
      id={`chapter-${chapter.id}`}
      className={`min-h-screen py-20 px-4 md:px-8 transition-opacity duration-500 ${
        isActive ? "opacity-100" : "opacity-70"
      }`}
    >
      <div className="max-w-3xl mx-auto">
        <div className="flex items-center gap-4 mb-8">
          <span className="text-4xl animate-float" style={{ animationDelay: `${chapter.id * 100}ms` }}>
            {chapter.icon}
          </span>
          <div>
            <p className="text-sm font-medium" style={{ color: chapter.color }}>
              Chapter {chapter.id}
            </p>
            <h2 className="text-3xl md:text-4xl font-bold">{chapter.title}</h2>
            <p className="text-zinc-500">{chapter.subtitle}</p>
          </div>
        </div>

        {chapter.quote && (
          <blockquote className="border-l-4 pl-4 my-6 italic text-zinc-400" style={{ borderColor: chapter.color }}>
            "{chapter.quote.text}"
            <footer className="text-sm mt-2 not-italic" style={{ color: chapter.color }}>
              — {chapter.quote.author}
            </footer>
          </blockquote>
        )}

        <div className="space-y-4">
          <h3 className="text-xl font-semibold text-cyan-400">🎯 Key Points</h3>
          <ul className="space-y-3">
            {chapter.keyPoints.map((point, i) => (
              <li
                key={i}
                className="flex items-start gap-3 animate-fade-in-up opacity-0"
                style={{ animationDelay: `${i * 100}ms`, animationFillMode: "forwards" }}
              >
                <span style={{ color: chapter.color }}>▸</span>
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>

        {chapter.codeExamples && chapter.codeExamples.length > 0 && (
          <div className="mt-8">
            <h3 className="text-xl font-semibold text-green-400 mb-4">📝 Code Examples</h3>
            {chapter.codeExamples.map((example, i) => (
              <CodeComparison key={i} {...example} />
            ))}
          </div>
        )}

        {chapter.tips && <TipCard tips={chapter.tips} />}
      </div>
    </section>
  );
}

// Navigation component
function Navigation({
  activeChapter,
  setActiveChapter,
}: {
  activeChapter: number;
  setActiveChapter: (id: number) => void;
}) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Mobile toggle */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed top-4 right-4 z-50 md:hidden bg-zinc-800 p-3 rounded-xl border border-zinc-700"
      >
        <span className="text-xl">{isOpen ? "✕" : "☰"}</span>
      </button>

      {/* Navigation sidebar */}
      <nav
        className={`fixed left-0 top-0 h-full w-64 bg-zinc-900/95 backdrop-blur-lg border-r border-zinc-800 z-40 transform transition-transform duration-300 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        } md:translate-x-0`}
      >
        <div className="p-4 border-b border-zinc-800">
          <h1 className="text-lg font-bold glow-text text-cyan-400">📖 Clean Code</h1>
          <p className="text-xs text-zinc-500">Interactive Guide</p>
        </div>
        <div className="overflow-y-auto h-[calc(100%-80px)] py-4">
          {chapters.map((chapter) => (
            <button
              key={chapter.id}
              onClick={() => {
                setActiveChapter(chapter.id);
                setIsOpen(false);
                document.getElementById(`chapter-${chapter.id}`)?.scrollIntoView({ behavior: "smooth" });
              }}
              className={`chapter-nav-item w-full px-4 py-3 text-left flex items-center gap-3 border-l-2 border-transparent ${
                activeChapter === chapter.id ? "active" : ""
              }`}
            >
              <span>{chapter.icon}</span>
              <div>
                <p className="text-xs text-zinc-500">Chapter {chapter.id}</p>
                <p className="text-sm font-medium">{chapter.title}</p>
              </div>
            </button>
          ))}
          <button
            onClick={() => {
              setIsOpen(false);
              document.getElementById("quiz-section")?.scrollIntoView({ behavior: "smooth" });
            }}
            className="chapter-nav-item w-full px-4 py-3 text-left flex items-center gap-3 border-l-2 border-transparent"
          >
            <span>🎮</span>
            <div>
              <p className="text-xs text-zinc-500">Interactive</p>
              <p className="text-sm font-medium">Quiz Time!</p>
            </div>
          </button>
        </div>
      </nav>
    </>
  );
}

// Progress bar component
function ProgressBar({ progress }: { progress: number }) {
  return <div className="progress-bar" style={{ width: `${progress}%` }} />;
}

// Main component
export default function Home() {
  const [activeChapter, setActiveChapter] = useState(1);
  const [progress, setProgress] = useState(0);
  const mainRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (!mainRef.current) return;

      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const scrollProgress = (scrollTop / docHeight) * 100;
      setProgress(scrollProgress);

      // Update active chapter based on scroll position
      const chapterElements = chapters.map((c) => document.getElementById(`chapter-${c.id}`));
      for (let i = chapterElements.length - 1; i >= 0; i--) {
        const el = chapterElements[i];
        if (el && el.getBoundingClientRect().top < window.innerHeight / 2) {
          setActiveChapter(chapters[i].id);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div ref={mainRef} className="min-h-screen">
      <ProgressBar progress={progress} />
      <Navigation activeChapter={activeChapter} setActiveChapter={setActiveChapter} />

      {/* Main content area */}
      <div className="md:ml-64">
        {/* Hero section */}
        <header className="min-h-screen flex flex-col items-center justify-center text-center px-4 py-20 relative overflow-hidden">
          {/* Background gradient */}
          <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 via-transparent to-violet-500/10" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(34,211,238,0.1),transparent_50%)]" />

          <div className="relative z-10 max-w-2xl mx-auto">
            <p className="text-cyan-400 font-mono text-sm mb-4 animate-fade-in-up">// Learn smarter, not harder</p>
            <h1 className="text-5xl md:text-7xl font-bold mb-6 animate-fade-in-up delay-100 bg-gradient-to-r from-white via-cyan-200 to-violet-200 bg-clip-text text-transparent">
              Clean Code
            </h1>
            <p className="text-xl md:text-2xl text-zinc-400 mb-2 animate-fade-in-up delay-200">
              A Handbook of Agile Software Craftsmanship
            </p>
            <p className="text-zinc-500 mb-8 animate-fade-in-up delay-300">by Robert C. Martin</p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up delay-400">
              <button
                onClick={() => document.getElementById("chapter-1")?.scrollIntoView({ behavior: "smooth" })}
                className="px-8 py-4 bg-gradient-to-r from-cyan-500 to-cyan-600 rounded-xl font-semibold hover:opacity-90 transition-opacity animate-pulse-glow"
              >
                Start Learning →
              </button>
              <button
                onClick={() => document.getElementById("quiz-section")?.scrollIntoView({ behavior: "smooth" })}
                className="px-8 py-4 bg-zinc-800 border border-zinc-700 rounded-xl font-semibold hover:bg-zinc-700 transition-colors"
              >
                🎮 Take Quiz
              </button>
            </div>

            <div className="mt-16 grid grid-cols-3 gap-8 text-center animate-fade-in-up delay-500">
              <div>
                <p className="text-3xl font-bold text-cyan-400">14</p>
                <p className="text-sm text-zinc-500">Chapters</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-violet-400">50+</p>
                <p className="text-sm text-zinc-500">Key Concepts</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-green-400">5</p>
                <p className="text-sm text-zinc-500">Quizzes</p>
              </div>
            </div>
          </div>

          {/* Scroll indicator */}
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
            <p className="text-zinc-500 text-sm">Scroll to explore</p>
            <div className="text-center text-2xl mt-2">↓</div>
          </div>
        </header>

        {/* Chapter sections */}
        {chapters.map((chapter) => (
          <ChapterSection key={chapter.id} chapter={chapter} isActive={activeChapter === chapter.id} />
        ))}

        {/* Quiz section */}
        <section id="quiz-section" className="min-h-screen py-20 px-4 md:px-8 bg-gradient-to-b from-transparent to-violet-500/5">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-12">
              <span className="text-5xl mb-4 block animate-float">🎮</span>
              <h2 className="text-4xl font-bold mb-4">Quiz Time!</h2>
              <p className="text-zinc-400">Test your understanding of Clean Code principles</p>
            </div>

            {quizzes.map((quiz, i) => (
              <Quiz key={i} quiz={quiz} index={i} />
            ))}
          </div>
        </section>

        {/* Summary section */}
        <section className="py-20 px-4 md:px-8">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold text-center mb-12">📋 Quick Reference</h2>

            <div className="grid gap-4 md:grid-cols-2">
              <div className="interactive-card p-6">
                <h3 className="text-lg font-semibold text-cyan-400 mb-4">✅ DO</h3>
                <ul className="space-y-2 text-sm text-zinc-300">
                  <li>→ Write small, focused functions</li>
                  <li>→ Use meaningful, intention-revealing names</li>
                  <li>→ Write tests before code (TDD)</li>
                  <li>→ Keep classes small with single responsibility</li>
                  <li>→ Express yourself in code, not comments</li>
                  <li>→ Follow consistent formatting</li>
                </ul>
              </div>

              <div className="interactive-card p-6">
                <h3 className="text-lg font-semibold text-red-400 mb-4">❌ DON'T</h3>
                <ul className="space-y-2 text-sm text-zinc-300">
                  <li>→ Write long, multi-purpose functions</li>
                  <li>→ Use cryptic or misleading names</li>
                  <li>→ Return or pass null</li>
                  <li>→ Leave commented-out code</li>
                  <li>→ Use magic numbers</li>
                  <li>→ Mix levels of abstraction</li>
                </ul>
              </div>
            </div>

            <div className="mt-8 interactive-card p-6">
              <h3 className="text-lg font-semibold text-violet-400 mb-4">🎯 The Boy Scout Rule</h3>
              <p className="text-zinc-300 text-lg text-center italic">
                "Leave the campground cleaner than you found it."
              </p>
              <p className="text-zinc-500 text-center text-sm mt-2">
                Every time you touch code, leave it a little better than before.
              </p>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="py-12 px-4 border-t border-zinc-800 text-center text-zinc-500 text-sm">
          <p>
            Based on{" "}
            <span className="text-cyan-400">"Clean Code: A Handbook of Agile Software Craftsmanship"</span>
          </p>
          <p className="mt-1">by Robert C. Martin (Uncle Bob)</p>
          <p className="mt-4 text-zinc-600">Made with ❤️ for developers who want to write better code</p>
        </footer>
      </div>
    </div>
  );
}
