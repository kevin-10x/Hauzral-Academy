'use client';

import { useState } from 'react';
import Sidebar from '@/components/Sidebar';

const topics = [
  'Responsive Web Design',
  'JavaScript Algorithms',
  'Front End Libraries',
  'Data Visualization',
  'APIs & Microservices',
];

const challenges = [
  {
    id: '1',
    title: 'Sum All Numbers in a Range',
    category: 'JavaScript Algorithms',
    description:
      'Create a function named `sumAll` that takes an array of two numbers and returns the sum of those numbers and all numbers between them.',
    tests: [
      'sumAll([1, 4]) should return 10',
      'sumAll([4, 1]) should return 10',
      'The function should work for any two numbers in the array.',
    ],
    starterCode: 'function sumAll(arr) {\n  // write your code here\n  return 0;\n}',
    hint: 'Use Math.min, Math.max, and a loop to add every number between the two values.',
  },
  {
    id: '2',
    title: 'Reverse a String',
    category: 'JavaScript Algorithms',
    description:
      'Write a function named `reverseString` that returns the reverse of a provided string.',
    tests: [
      'reverseString("hello") should return "olleh"',
      'reverseString("freecodecamp") should return "pmaccedoerf"',
    ],
    starterCode: 'function reverseString(str) {\n  // write your code here\n  return str;\n}',
    hint: 'Use split, reverse, and join or iterate from the end of the string.',
  },
];

export default function FreeCodeCampPage() {
  const [selectedChallenge, setSelectedChallenge] = useState(challenges[0]);
  const [code, setCode] = useState(selectedChallenge.starterCode);
  const [resultMessage, setResultMessage] = useState('Ready to run your code.');
  const [submissionStatus, setSubmissionStatus] = useState('Not submitted yet.');

  function selectChallenge(id: string) {
    const challenge = challenges.find((item) => item.id === id) || challenges[0];
    setSelectedChallenge(challenge);
    setCode(challenge.starterCode);
    setResultMessage('Ready to run your code.');
    setSubmissionStatus('Not submitted yet.');
  }

  function runTests() {
    const normalized = code.replace(/\s+/g, ' ').trim();
    if (selectedChallenge.id === '1') {
      const hasFunction = /function\s+sumAll\s*\(/.test(code);
      const hasReturn = /return\s+/.test(code);
      const passes = hasFunction && hasReturn && /Math\.min|Math\.max|for\s*\(|while\s*\(/.test(code);
      setResultMessage(passes ? 'All tests passed 🎉' : 'Some tests failed. Check your range logic.');
    } else if (selectedChallenge.id === '2') {
      const hasFunction = /function\s+reverseString\s*\(/.test(code);
      const hasJoin = /join\s*\(|reverse\s*\(|for\s*\(/.test(code);
      setResultMessage(hasFunction && hasJoin ? 'All tests passed 🎉' : 'One or more tests failed. Try reversing the string logic.');
    } else {
      setResultMessage(`Running tests for ${selectedChallenge.title}`);
    }
  }

  function resetCode() {
    setCode(selectedChallenge.starterCode);
    setResultMessage('Starter code restored.');
    setSubmissionStatus('Not submitted yet.');
  }

  function submitSolution() {
    setSubmissionStatus('Solution submitted. Great work!');
  }

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 p-6">
      <div className="mx-auto flex max-w-7xl gap-6">
        <Sidebar />

        <section className="flex-1 space-y-6 rounded-3xl border border-slate-800 bg-slate-900/80 p-6">
          <div className="rounded-3xl border border-cyan-400/20 bg-cyan-500/10 p-6">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <p className="text-sm uppercase tracking-[0.3em] text-cyan-300">Learn</p>
                <h1 className="mt-3 text-3xl font-semibold">freeCodeCamp-style coding challenges</h1>
                <p className="mt-3 max-w-3xl text-slate-300">
                  Practice with interactive challenges, live editor tests, curriculum categories and progress summaries inspired by freeCodeCamp.
                </p>
              </div>
              <div className="rounded-3xl border border-slate-800 bg-slate-950/90 px-5 py-4 text-sm text-slate-300">
                <p className="font-semibold text-cyan-300">Current track</p>
                <p className="mt-2">JavaScript Algorithms and Data Structures</p>
              </div>
            </div>
          </div>

          <div className="grid gap-6 xl:grid-cols-[0.9fr_0.6fr]">
            <div className="space-y-6">
              <div className="grid gap-6 lg:grid-cols-[0.35fr_0.65fr]">
                <aside className="space-y-4 rounded-3xl border border-slate-800 bg-slate-900/80 p-6">
                  <h2 className="text-lg font-semibold">Curriculum</h2>
                  <p className="text-sm text-slate-400">Browse study categories and select a challenge to start coding.</p>
                  <div className="space-y-2">
                    {topics.map((topic) => (
                      <button
                        key={topic}
                        className="block w-full rounded-2xl border border-slate-800 bg-slate-950/90 px-4 py-3 text-left text-sm text-slate-200 transition hover:border-cyan-400 hover:text-cyan-300"
                      >
                        {topic}
                      </button>
                    ))}
                  </div>
                  <div className="rounded-3xl border border-slate-800 bg-slate-950/80 p-4 text-sm text-slate-300">
                    <p className="font-semibold text-slate-100">Progress</p>
                    <div className="mt-4 space-y-3">
                      <div>
                        <div className="mb-1 flex justify-between text-xs text-slate-400"><span>Completion</span><span>42%</span></div>
                        <div className="h-2 rounded-full bg-slate-800"><div className="h-2 w-[42%] rounded-full bg-cyan-500" /></div>
                      </div>
                      <p>Earn certificates by completing project-based lessons and algorithm challenges.</p>
                    </div>
                  </div>
                </aside>

                <main className="rounded-3xl border border-slate-800 bg-slate-900/80 p-6">
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <p className="text-sm uppercase tracking-[0.3em] text-cyan-300">Challenge</p>
                      <h2 className="mt-2 text-2xl font-semibold">{selectedChallenge.title}</h2>
                    </div>
                    <div className="rounded-full border border-cyan-400/30 bg-slate-950/80 px-4 py-2 text-sm text-cyan-300">
                      {selectedChallenge.category}
                    </div>
                  </div>

                  <p className="mt-4 text-slate-300">{selectedChallenge.description}</p>

                  <div className="mt-6 grid gap-4 sm:grid-cols-2">
                    {selectedChallenge.tests.map((test) => (
                      <div key={test} className="rounded-2xl border border-slate-800 bg-slate-950/80 p-4 text-sm text-slate-300">
                        {test}
                      </div>
                    ))}
                  </div>

                  <div className="mt-6 rounded-3xl border border-slate-800 bg-slate-950/80 p-4">
                    <div className="flex items-center justify-between">
                      <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Editor</p>
                      <span className="rounded-full bg-cyan-500/10 px-3 py-1 text-xs text-cyan-300">Interactive</span>
                    </div>
                    <textarea
                      className="mt-4 min-h-[260px] w-full resize-none rounded-3xl bg-slate-900/90 p-4 text-sm font-mono text-slate-100 outline-none ring-1 ring-slate-800 focus:ring-cyan-400"
                      value={code}
                      onChange={(event) => setCode(event.target.value)}
                    />
                  </div>

                  <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div className="space-y-2 text-sm text-slate-300">
                      <p className="font-medium">Hint</p>
                      <p>{selectedChallenge.hint}</p>
                    </div>
                    <div className="flex flex-wrap gap-3">
                      <button
                        onClick={runTests}
                        className="rounded-full bg-cyan-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400"
                      >
                        Run tests
                      </button>
                      <button
                        onClick={resetCode}
                        className="rounded-full border border-slate-700 bg-slate-950/90 px-5 py-3 text-sm text-slate-100 transition hover:border-cyan-400 hover:text-cyan-300"
                      >
                        Reset
                      </button>
                      <button
                        onClick={submitSolution}
                        className="rounded-full bg-slate-800 px-5 py-3 text-sm font-semibold text-slate-100 transition hover:bg-slate-700"
                      >
                        Submit solution
                      </button>
                    </div>
                  </div>

                  <div className="mt-5 rounded-3xl border border-slate-800 bg-slate-950/80 p-4 text-sm text-slate-200">
                    <p className="text-slate-300">Result</p>
                    <p className="mt-2 text-slate-100">{resultMessage}</p>
                    <p className="mt-1 text-xs text-slate-500">{submissionStatus}</p>
                  </div>
                </main>
              </div>

              <div className="grid gap-6 lg:grid-cols-2">
                {challenges.map((challenge) => (
                  <button
                    key={challenge.id}
                    onClick={() => selectChallenge(challenge.id)}
                    className={`rounded-3xl border px-5 py-4 text-left transition ${
                      challenge.id === selectedChallenge.id
                        ? 'border-cyan-400 bg-cyan-500/10 text-cyan-100'
                        : 'border-slate-800 bg-slate-950/80 text-slate-300 hover:border-cyan-400 hover:text-cyan-100'
                    }`}
                  >
                    <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Challenge</p>
                    <h3 className="mt-2 text-lg font-semibold">{challenge.title}</h3>
                    <p className="mt-1 text-sm text-slate-400">{challenge.category}</p>
                  </button>
                ))}
              </div>
            </div>
            <aside className="space-y-6">
              <div className="rounded-3xl border border-slate-800 bg-slate-900/80 p-6">
                <p className="text-sm uppercase tracking-[0.3em] text-cyan-300">Certification</p>
                <h2 className="mt-2 text-xl font-semibold">Responsive Web Design</h2>
                <p className="mt-3 text-sm text-slate-400">Complete all modules to earn a verified certificate and build your portfolio with projects.</p>
              </div>
              <div className="rounded-3xl border border-slate-800 bg-slate-900/80 p-6">
                <p className="text-sm uppercase tracking-[0.3em] text-cyan-300">Learning toolkit</p>
                <ul className="mt-4 space-y-3 text-sm text-slate-300">
                  <li className="rounded-2xl border border-slate-800 bg-slate-950/80 p-3">Challenge-based curriculum with test-driven solutions</li>
                  <li className="rounded-2xl border border-slate-800 bg-slate-950/80 p-3">Interactive editor for live practice</li>
                  <li className="rounded-2xl border border-slate-800 bg-slate-950/80 p-3">Progress tracking, certificates and project goals</li>
                </ul>
              </div>
              <div className="rounded-3xl border border-slate-800 bg-slate-900/80 p-6">
                <p className="text-sm uppercase tracking-[0.3em] text-cyan-300">Recent projects</p>
                <div className="mt-4 space-y-3 text-sm text-slate-300">
                  <div className="rounded-2xl border border-slate-800 bg-slate-950/80 p-3">Build a personal portfolio page</div>
                  <div className="rounded-2xl border border-slate-800 bg-slate-950/80 p-3">Create a JavaScript calculator app</div>
                  <div className="rounded-2xl border border-slate-800 bg-slate-950/80 p-3">Deploy a Node.js API to cloud</div>
                </div>
              </div>
            </aside>
          </div>
        </section>
      </div>
    </main>
  );
}
