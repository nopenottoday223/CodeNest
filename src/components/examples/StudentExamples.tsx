import { ChevronLeft, ChevronRight, RotateCcw } from 'lucide-react';
import { useEffect, useState, type FormEvent } from 'react';
import type { TaskExampleSpec } from '../../data/examples';
import { SiteShell } from './SiteShell';

/* -------------------------------------------------------------------------- */
/* 1. TIMETABLE GENERATOR: WeekGrid Planner                                   */
/* -------------------------------------------------------------------------- */
function TimetableSite({ spec }: { spec: TaskExampleSpec }) {
  const [slots, setSlots] = useState([
    { id: 1, day: 'Monday', time: '08:30 AM', subject: 'Linear Algebra', room: 'Hall 204', focus: true },
    { id: 2, day: 'Tuesday', time: '10:00 AM', subject: 'Data Structures Lab', room: 'Lab B', focus: false },
    { id: 3, day: 'Wednesday', time: '04:00 PM', subject: 'Physics Revision Block', room: 'Desk', focus: true },
  ]);
  const [subject, setSubject] = useState('');
  const [day, setDay] = useState('Thursday');
  const [time, setTime] = useState('06:00 PM');

  const addSlot = (e: FormEvent) => {
    e.preventDefault();
    if (!subject.trim()) return;
    setSlots((prev) => [
      ...prev,
      { id: Date.now(), day, time, subject: subject.trim(), room: 'Study Desk', focus: true },
    ]);
    setSubject('');
  };

  return (
    <SiteShell spec={spec}>
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <form
          onSubmit={addSlot}
          className="space-y-3 rounded-xl border border-[#14202B]/12 bg-white p-5 lg:col-span-4"
        >
          <h2 className="font-display text-lg font-semibold text-[#14202B]">
            Add Class or Study Slot
          </h2>
          <input
            type="text"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            placeholder="Subject name"
            aria-label="Subject name"
            className="w-full rounded-lg border border-[#14202B]/20 bg-[#F3F6F9] px-3 py-2 text-sm"
          />
          <select
            value={day}
            onChange={(e) => setDay(e.target.value)}
            aria-label="Weekday"
            className="w-full rounded-lg border border-[#14202B]/20 bg-[#F3F6F9] px-3 py-2 text-sm"
          >
            {['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'].map(
              (d) => (
                <option key={d} value={d}>
                  {d}
                </option>
              ),
            )}
          </select>
          <input
            type="text"
            value={time}
            onChange={(e) => setTime(e.target.value)}
            aria-label="Time slot"
            className="w-full rounded-lg border border-[#14202B]/20 bg-[#F3F6F9] px-3 py-2 text-sm font-mono"
          />
          <button
            type="submit"
            className="w-full rounded-lg bg-[#1E4A3B] py-2.5 text-xs font-semibold text-white"
          >
            Add to Weekly Grid
          </button>
        </form>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:col-span-8">
          {slots.map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() =>
                setSlots((prev) =>
                  prev.map((x) => (x.id === s.id ? { ...x, focus: !x.focus } : x)),
                )
              }
              className={`rounded-xl border p-4 text-left transition-colors ${
                s.focus
                  ? 'border-[#1E4A3B] bg-white'
                  : 'border-[#14202B]/12 bg-[#F8FAFC] opacity-75'
              }`}
            >
              <div className="flex items-center justify-between text-xs font-mono text-[#1E4A3B]">
                <span>{s.day}</span>
                <span>{s.time}</span>
              </div>
              <p className="mt-1.5 font-display text-lg font-semibold text-[#14202B]">
                {s.subject}
              </p>
              <p className="mt-1 text-xs text-[#536475]">
                {s.room} · {s.focus ? 'Priority Revision' : 'Standard Class'}
              </p>
            </button>
          ))}
        </div>
      </div>
    </SiteShell>
  );
}

/* -------------------------------------------------------------------------- */
/* 2. HOMEWORK TRACKER: DueDesk Tracker                                       */
/* -------------------------------------------------------------------------- */
function HomeworkSite({ spec }: { spec: TaskExampleSpec }) {
  const [tasks, setTasks] = useState([
    { id: 1, title: 'Read Chapter 4 · Thermodynamics', subject: 'Physics', due: 'Tomorrow', done: true },
    { id: 2, title: 'Solve 15 Calculus Integration Problems', subject: 'Math', due: 'Fri', done: false },
    { id: 3, title: 'Review Binary Tree Notes', subject: 'CS', due: 'Sat', done: false },
  ]);
  const [filterSub, setFilterSub] = useState('All');
  const [newTask, setNewTask] = useState('');

  const doneCount = tasks.filter((t) => t.done).length;
  const visible =
    filterSub === 'All' ? tasks : tasks.filter((t) => t.subject === filterSub);

  const addTask = (e: FormEvent) => {
    e.preventDefault();
    if (!newTask.trim()) return;
    setTasks((prev) => [
      { id: Date.now(), title: newTask.trim(), subject: 'Math', due: 'Mon', done: false },
      ...prev,
    ]);
    setNewTask('');
  };

  return (
    <SiteShell spec={spec}>
      <section className="rounded-xl border border-[#1C1915]/12 bg-white p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold text-[#274E37]">
              Completion Progress: {doneCount} of {tasks.length} tasks done
            </p>
            <div className="mt-2 h-2 w-56 overflow-hidden rounded-full bg-[#F7F3EA]">
              <div
                style={{
                  width: `${Math.round((doneCount / Math.max(tasks.length, 1)) * 100)}%`,
                }}
                className="h-full bg-[#274E37] transition-all"
              />
            </div>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {['All', 'Math', 'Physics', 'CS'].map((sub) => (
              <button
                key={sub}
                type="button"
                onClick={() => setFilterSub(sub)}
                className={`rounded-md px-3 py-1.5 text-xs font-medium ${
                  filterSub === sub
                    ? 'bg-[#274E37] text-[#F7F3EA]'
                    : 'bg-[#F7F3EA] text-[#1C1915]'
                }`}
              >
                {sub}
              </button>
            ))}
          </div>
        </div>

        <form onSubmit={addTask} className="flex flex-col gap-2 sm:flex-row">
          <input
            type="text"
            value={newTask}
            onChange={(e) => setNewTask(e.target.value)}
            placeholder="Add a reading or practice task..."
            aria-label="New homework task"
            className="flex-1 rounded-lg border border-[#1C1915]/20 bg-[#F7F3EA] px-3.5 py-2 text-sm"
          />
          <button
            type="submit"
            className="rounded-lg bg-[#274E37] px-5 py-2 text-xs font-semibold text-[#F7F3EA]"
          >
            Add Task
          </button>
        </form>

        <div className="divide-y divide-[#1C1915]/10">
          {visible.map((task) => (
            <label
              key={task.id}
              className="flex cursor-pointer items-center justify-between py-3"
            >
              <span className="flex items-center gap-3">
                <input
                  type="checkbox"
                  checked={task.done}
                  onChange={() =>
                    setTasks((prev) =>
                      prev.map((x) => (x.id === task.id ? { ...x, done: !x.done } : x)),
                    )
                  }
                  className="h-4 w-4 accent-[#274E37]"
                />
                <span
                  className={`text-sm ${
                    task.done ? 'line-through text-[#61594F]' : 'text-[#1C1915] font-medium'
                  }`}
                >
                  {task.title}
                </span>
              </span>
              <span className="font-mono text-xs text-[#274E37]">
                {task.subject} · {task.due}
              </span>
            </label>
          ))}
        </div>
      </section>
    </SiteShell>
  );
}

/* -------------------------------------------------------------------------- */
/* 3. MCQ QUIZ APPLICATION: PrepPulse Quiz                                    */
/* -------------------------------------------------------------------------- */
function McqQuizSite({ spec }: { spec: TaskExampleSpec }) {
  const questions = [
    {
      q: 'Which HTTP status code indicates a resource was successfully created?',
      options: ['200 OK', '201 Created', '304 Not Modified'],
      correct: 1,
      explain: '201 Created specifically confirms a new record was created on the server.',
    },
    {
      q: 'Which HTML element provides native semantics for top site navigation?',
      options: ['<section>', '<nav>', '<aside>'],
      correct: 1,
      explain: '<nav> marks primary navigation blocks for browsers and screen readers.',
    },
    {
      q: 'In CSS, which unit scales relative to the root html font size?',
      options: ['em', 'rem', 'vh'],
      correct: 1,
      explain: 'rem always scales relative to the root element font size.',
    },
  ];

  const [idx, setIdx] = useState(0);
  const [chosen, setChosen] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const current = questions[idx];

  const handleSelect = (optIdx: number) => {
    if (chosen !== null) return;
    setChosen(optIdx);
    if (optIdx === current.correct) {
      setScore((s) => s + 1);
    }
  };

  const handleNext = () => {
    if (idx + 1 >= questions.length) {
      setFinished(true);
    } else {
      setIdx((i) => i + 1);
      setChosen(null);
    }
  };

  const handleRestart = () => {
    setIdx(0);
    setChosen(null);
    setScore(0);
    setFinished(false);
  };

  return (
    <SiteShell spec={spec} onPrimaryAction={handleRestart}>
      <section className="rounded-xl border border-[#F5EFE6]/14 bg-[#1B2822] p-6 sm:p-8">
        {finished ? (
          <div className="space-y-4 text-center py-6">
            <p className="font-mono text-xs text-[#D9A44E]">Practice Complete</p>
            <h2 className="font-display text-3xl font-semibold text-[#F5EFE6]">
              You scored {score} / {questions.length}
            </h2>
            <button
              type="button"
              onClick={handleRestart}
              className="rounded-lg bg-[#D9A44E] px-5 py-2.5 text-xs font-semibold text-[#131C18]"
            >
              Restart Practice Quiz
            </button>
          </div>
        ) : (
          <div className="space-y-5">
            <div className="flex items-center justify-between text-xs font-mono text-[#D9A44E]">
              <span>
                Question {idx + 1} of {questions.length}
              </span>
              <span>Score: {score}</span>
            </div>
            <h2 className="font-display text-2xl font-semibold text-[#F5EFE6]">
              {current.q}
            </h2>
            <div className="space-y-2.5">
              {current.options.map((opt, i) => {
                const picked = chosen === i;
                const isRight = i === current.correct;
                return (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => handleSelect(i)}
                    className={`w-full rounded-lg border px-4 py-3 text-left text-sm transition-colors ${
                      chosen === null
                        ? 'border-[#F5EFE6]/15 bg-[#131C18] text-[#F5EFE6] hover:border-[#D9A44E]'
                        : isRight
                          ? 'border-[#7BAE7F] bg-[#163123] text-[#8DE094]'
                          : picked
                            ? 'border-[#F3B07C] bg-[#301E17] text-[#F3B07C]'
                            : 'border-[#F5EFE6]/10 bg-[#131C18] text-[#A8B7AE]'
                    }`}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>
            {chosen !== null && (
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg bg-[#131C18] p-4">
                <p className="text-xs text-[#F5EFE6]">{current.explain}</p>
                <button
                  type="button"
                  onClick={handleNext}
                  className="rounded-lg bg-[#D9A44E] px-4 py-2 text-xs font-semibold text-[#131C18]"
                >
                  {idx + 1 === questions.length ? 'See Final Score' : 'Next Question'}
                </button>
              </div>
            )}
          </div>
        )}
      </section>
    </SiteShell>
  );
}

/* -------------------------------------------------------------------------- */
/* 4. STUDY PLANNER: SyllabusArc Focus & Mastery                              */
/* -------------------------------------------------------------------------- */
function StudyPlannerSite({ spec }: { spec: TaskExampleSpec }) {
  const [seconds, setSeconds] = useState(25 * 60);
  const [running, setRunning] = useState(false);
  const [chapters, setChapters] = useState([
    { name: 'Unit 1: Cell Biology & Genetics', status: 'Mastered' as 'To Study' | 'Revising' | 'Mastered' },
    { name: 'Unit 2: Organic Reaction Mechanisms', status: 'Revising' as 'To Study' | 'Revising' | 'Mastered' },
    { name: 'Unit 3: Electrochemistry Numericals', status: 'To Study' as 'To Study' | 'Revising' | 'Mastered' },
  ]);

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => {
      setSeconds((s) => (s > 0 ? s - 1 : 0));
    }, 1000);
    return () => clearInterval(id);
  }, [running]);

  const mins = String(Math.floor(seconds / 60)).padStart(2, '0');
  const secs = String(seconds % 60).padStart(2, '0');

  const cycleStatus = (index: number) => {
    const order = ['To Study', 'Revising', 'Mastered'] as const;
    setChapters((prev) =>
      prev.map((ch, i) => {
        if (i !== index) return ch;
        const next = order[(order.indexOf(ch.status) + 1) % order.length];
        return { ...ch, status: next };
      }),
    );
  };

  return (
    <SiteShell spec={spec} onPrimaryAction={() => setRunning((r) => !r)}>
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="flex flex-col items-center justify-center rounded-xl border border-[#221914]/12 bg-white p-6 text-center lg:col-span-5">
          <p className="text-xs font-semibold text-[#3B281E]">Focus Sprint Timer</p>
          <p className="mt-2 font-mono text-5xl font-semibold text-[#221914] tabular-nums">
            {mins}:{secs}
          </p>
          <div className="mt-5 flex gap-2">
            <button
              type="button"
              onClick={() => setRunning((r) => !r)}
              className="rounded-lg bg-[#3B281E] px-5 py-2 text-xs font-semibold text-[#FAF6EE]"
            >
              {running ? 'Pause Focus' : 'Start 25m Block'}
            </button>
            <button
              type="button"
              aria-label="Reset focus timer"
              onClick={() => {
                setRunning(false);
                setSeconds(25 * 60);
              }}
              className="rounded-lg border border-[#221914]/20 px-3 py-2 text-xs"
            >
              <RotateCcw className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        <div className="rounded-xl border border-[#221914]/12 bg-white p-6 lg:col-span-7">
          <h2 className="font-display text-lg font-semibold text-[#221914]">
            Click Any Chapter to Cycle Mastery Stage
          </h2>
          <div className="mt-4 space-y-2.5">
            {chapters.map((ch, idx) => (
              <button
                key={ch.name}
                type="button"
                onClick={() => cycleStatus(idx)}
                className="flex w-full items-center justify-between rounded-lg border border-[#221914]/12 bg-[#FAF6EE] px-4 py-3 text-left"
              >
                <span className="text-sm font-medium">{ch.name}</span>
                <span className="font-mono text-xs font-semibold text-[#3B281E]">
                  {ch.status}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </SiteShell>
  );
}

/* -------------------------------------------------------------------------- */
/* 5. EXAM SCORE & GPA TRACKER: GradeScope CGPA                               */
/* -------------------------------------------------------------------------- */
const GRADE_POINTS: Record<string, number> = {
  O: 10,
  'A+': 9,
  A: 8,
  'B+': 7,
  B: 6,
};

function GpaCalculatorSite({ spec }: { spec: TaskExampleSpec }) {
  const [courses, setCourses] = useState([
    { id: 1, name: 'Algorithms & Complexity', credits: 4, grade: 'A+' },
    { id: 2, name: 'Database Systems', credits: 4, grade: 'O' },
    { id: 3, name: 'Technical Communication', credits: 2, grade: 'A' },
  ]);

  const totalCredits = courses.reduce((s, c) => s + c.credits, 0);
  const weightedSum = courses.reduce(
    (s, c) => s + c.credits * (GRADE_POINTS[c.grade] ?? 8),
    0,
  );
  const sgpa = totalCredits > 0 ? (weightedSum / totalCredits).toFixed(2) : '0.00';

  return (
    <SiteShell spec={spec}>
      <section className="rounded-xl border border-[#102119]/12 bg-white p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#102119]/10 pb-4">
          <div>
            <p className="text-xs text-[#4C6257]">Calculated Semester SGPA</p>
            <p className="font-mono text-3xl font-semibold text-[#144532] tabular-nums">
              {sgpa} <span className="text-sm text-[#4C6257]">/ 10.00</span>
            </p>
          </div>
          <button
            type="button"
            onClick={() =>
              setCourses((prev) => [
                ...prev,
                {
                  id: Date.now(),
                  name: `Elective Course ${prev.length + 1}`,
                  credits: 3,
                  grade: 'A+',
                },
              ])
            }
            className="rounded-lg bg-[#144532] px-4 py-2 text-xs font-semibold text-white"
          >
            + Add Course
          </button>
        </div>

        <div className="space-y-3">
          {courses.map((course) => (
            <div
              key={course.id}
              className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-[#102119]/12 bg-[#EFF5F1] px-4 py-3"
            >
              <span className="font-medium text-sm text-[#102119]">
                {course.name} ({course.credits} credits)
              </span>
              <div className="flex items-center gap-2">
                {Object.keys(GRADE_POINTS).map((g) => (
                  <button
                    key={g}
                    type="button"
                    onClick={() =>
                      setCourses((prev) =>
                        prev.map((c) => (c.id === course.id ? { ...c, grade: g } : c)),
                      )
                    }
                    className={`rounded px-2.5 py-1 font-mono text-xs font-semibold ${
                      course.grade === g
                        ? 'bg-[#144532] text-white'
                        : 'bg-white text-[#102119]'
                    }`}
                  >
                    {g}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </SiteShell>
  );
}

/* -------------------------------------------------------------------------- */
/* 6. FLASHCARD & REVISION DECK APP: RecallCard Decks                         */
/* -------------------------------------------------------------------------- */
function FlashcardsSite({ spec }: { spec: TaskExampleSpec }) {
  const cards = [
    { deck: 'Web Dev', front: 'What does `tabular-nums` fix in CSS?', back: 'Ensures digits share equal horizontal width so prices and counters align cleanly in columns.' },
    { deck: 'Biology', front: 'Where does the light-dependent stage of photosynthesis occur?', back: 'Inside the thylakoid membranes of the chloroplast.' },
    { deck: 'Physics', front: 'State Ohm’s Law formula.', back: 'V = I × R (Voltage equals Current multiplied by Resistance).' },
  ];

  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [mastered, setMastered] = useState<number[]>([]);

  const card = cards[index];

  const nextCard = () => {
    setFlipped(false);
    setIndex((i) => (i + 1) % cards.length);
  };

  return (
    <SiteShell spec={spec} onPrimaryAction={() => setFlipped((f) => !f)}>
      <section className="rounded-xl border border-[#F7F0E6]/14 bg-[#261D17] p-6 sm:p-8">
        <div className="flex items-center justify-between text-xs font-mono text-[#E0A458]">
          <span>
            Deck: {card.deck} · Card {index + 1} / {cards.length}
          </span>
          <span>Mastered: {mastered.length}</span>
        </div>

        <button
          type="button"
          onClick={() => setFlipped((f) => !f)}
          className="mt-5 flex min-h-[190px] w-full flex-col items-center justify-center rounded-xl border border-[#E0A458]/35 bg-[#1A1410] p-6 text-center transition-colors hover:border-[#E0A458]"
        >
          <p className="text-xs font-semibold text-[#E0A458]">
            {flipped ? 'Answer (Tap to see Question)' : 'Question (Tap Card to Flip)'}
          </p>
          <p className="mt-3 max-w-xl font-display text-xl sm:text-2xl font-medium text-[#F7F0E6]">
            {flipped ? card.back : card.front}
          </p>
        </button>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => {
              setFlipped(false);
              setIndex((i) => (i - 1 + cards.length) % cards.length);
            }}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#F7F0E6]/20 px-4 py-2 text-xs text-[#F7F0E6]"
          >
            <ChevronLeft className="h-3.5 w-3.5" />
            <span>Previous</span>
          </button>

          <button
            type="button"
            onClick={() => {
              if (!mastered.includes(index)) {
                setMastered((prev) => [...prev, index]);
              }
              nextCard();
            }}
            className="rounded-lg bg-[#E0A458] px-5 py-2 text-xs font-semibold text-[#1A1410]"
          >
            Got It · Next Card
          </button>

          <button
            type="button"
            onClick={nextCard}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#F7F0E6]/20 px-4 py-2 text-xs text-[#F7F0E6]"
          >
            <span>Next</span>
            <ChevronRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </section>
    </SiteShell>
  );
}

export function StudentPackageExample({ spec }: { spec: TaskExampleSpec }) {
  switch (spec.packageId) {
    case 'stu-timetable':
      return <TimetableSite spec={spec} />;
    case 'stu-homework':
      return <HomeworkSite spec={spec} />;
    case 'stu-mcq':
      return <McqQuizSite spec={spec} />;
    case 'stu-planner':
      return <StudyPlannerSite spec={spec} />;
    case 'stu-gpa':
      return <GpaCalculatorSite spec={spec} />;
    case 'stu-flashcards':
    default:
      return <FlashcardsSite spec={spec} />;
  }
}
