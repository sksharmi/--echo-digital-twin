
import { useState, useEffect } from 'react'
import './App.css'

function App() {

  // User Personalization
  const [userName, setUserName] = useState(
    () => localStorage.getItem('echo-user-name') || ''
  )
  const [nameInput, setNameInput] = useState('')

  // Daily Intention
  const [intention, setIntention] = useState('')
  const [savedIntention, setSavedIntention] = useState(
    () => localStorage.getItem('echo-intention') || ''
  )

  // Mood Journal
  const [mood, setMood] = useState('Happy')
  const [thought, setThought] = useState('')
  const [entries, setEntries] = useState(
    () => JSON.parse(localStorage.getItem('echo-journal') || '[]')
  )

  // Personal Timeline
  const [eventTitle, setEventTitle] = useState('')
  const [eventDescription, setEventDescription] = useState('')
  const [eventDate, setEventDate] = useState(
    new Date().toISOString().split('T')[0]
  )
  const [events, setEvents] = useState(
    () => JSON.parse(localStorage.getItem('echo-timeline') || '[]')
  )

  // Future Goals
  const [goalTitle, setGoalTitle] = useState('')
  const [goalDescription, setGoalDescription] = useState('')
  const [goalDate, setGoalDate] = useState('')
  const [goals, setGoals] = useState(
    () => JSON.parse(localStorage.getItem('echo-goals') || '[]')
  )

  // Save user name
  useEffect(() => {
    if (userName.trim()) {
      localStorage.setItem('echo-user-name', userName.trim())
    }
  }, [userName])

  // Save data automatically
  useEffect(() => {
    localStorage.setItem('echo-intention', savedIntention)
  }, [savedIntention])

  useEffect(() => {
    localStorage.setItem('echo-journal', JSON.stringify(entries))
  }, [entries])

  useEffect(() => {
    localStorage.setItem('echo-timeline', JSON.stringify(events))
  }, [events])

  useEffect(() => {
    localStorage.setItem('echo-goals', JSON.stringify(goals))
  }, [goals])

  // Save user name
  const saveName = () => {
    if (!nameInput.trim()) return
    setUserName(nameInput.trim())
    setNameInput('')
  }

  // Change user name
  const changeName = () => {
    const newName = window.prompt('Enter your new name:', userName)
    if (newName && newName.trim()) {
      setUserName(newName.trim())
    }
  }

  // Save intention
  const saveIntention = () => {
    if (!intention.trim()) return
    setSavedIntention(intention)
    setIntention('')
  }

  // Save journal
  const saveJournal = () => {
    if (!thought.trim()) return

    setEntries([
      {
        id: Date.now(),
        mood,
        thought,
        date: new Date().toLocaleDateString()
      },
      ...entries
    ])
    setThought('')
  }

  // Save timeline event
  const saveEvent = () => {
    if (!eventTitle.trim() || !eventDate) return

    setEvents([
      {
        id: Date.now(),
        title: eventTitle,
        description: eventDescription,
        date: eventDate
      },
      ...events
    ])

    setEventTitle('')
    setEventDescription('')
  }

  // Add goal
  const addGoal = () => {
    if (!goalTitle.trim() || !goalDate) return

    setGoals([
      ...goals,
      {
        id: Date.now(),
        title: goalTitle,
        description: goalDescription,
        targetDate: goalDate,
        progress: 0,
        completed: false
      }
    ])

    setGoalTitle('')
    setGoalDescription('')
    setGoalDate('')
  }

  // Update goal progress
  const updateProgress = (id, progress) => {
    setGoals(previous =>
      previous.map(goal =>
        goal.id === id
          ? {
              ...goal,
              progress: Number(progress),
              completed: Number(progress) === 100
            }
          : goal
      )
    )
  }

  // Delete goal
  const deleteGoal = (id) => {
    setGoals(previous =>
      previous.filter(goal => goal.id !== id)
    )
  }

  // Analytics calculations
  const moodCounts = entries.reduce((counts, entry) => {
    counts[entry.mood] = (counts[entry.mood] || 0) + 1
    return counts
  }, {})

  const mostCommonMood = Object.keys(moodCounts).length
    ? Object.keys(moodCounts).reduce((a, b) =>
        moodCounts[a] >= moodCounts[b] ? a : b
      )
    : null

  const completedGoals = goals.filter(
    goal => goal.completed
  ).length

  const averageProgress = goals.length
    ? Math.round(
        goals.reduce((total, goal) => total + goal.progress, 0) /
        goals.length
      )
    : 0

  // Personal AI-style insight
  const getInsight = () => {
    if (entries.length === 0 && goals.length === 0) {
      return 'Your journey starts here! Add journal entries and goals to discover your personal patterns.'
    }

    if (entries.length > 0 && mostCommonMood === 'Happy') {
      return 'Happy is your most frequent mood. Keep noticing the little things that bring joy into your life!'
    }

    if (entries.length > 0 && mostCommonMood === 'Sad') {
      return 'Your journal shows Sad as your most frequent mood. Be kind to yourself and take things one step at a time.'
    }

    if (completedGoals > 0) {
      return `Amazing! You have completed ${completedGoals} goal(s). Keep moving forward with the same determination.`
    }

    if (goals.length > 0) {
      return `You have ${goals.length} active goals and an average progress of ${averageProgress}%. Every small step counts!`
    }

    return 'You are building a habit of self-reflection. Keep recording your thoughts and feelings.'
  }

  // First-time name setup
  if (!userName) {
    return (
      <div className="app-container">
        <main className="main-content">
          <section className="hero">
            <h1>ECHO<span>.</span></h1>
            <p className="eyebrow">YOUR DIGITAL TWIN</p>
          </section>

          <section className="panel">
            <p className="eyebrow">WELCOME TO YOUR SPACE</p>
            <h2>Let's get to know you ✦</h2>
            <p>What should we call you?</p>

            <div className="form-group">
              <input
                type="text"
                placeholder="Enter your name..."
                value={nameInput}
                onChange={e => setNameInput(e.target.value)}
                onKeyDown={e => {
                  if (e.key === 'Enter') saveName()
                }}
              />

              <button onClick={saveName}>
                Enter ECHO ✨
              </button>
            </div>
          </section>
        </main>
      </div>
    )
  }

  return (
    <div className="app-container">

      {/* Sidebar */}
      <aside className="sidebar">
        <h2 className="logo">ECHO<span>.</span></h2>
        <p className="sidebar-subtitle">YOUR DIGITAL TWIN</p>

        <nav>
          <a href="#home">⌂ Dashboard</a>
          <a href="#intention">✦ Daily Intention</a>
          <a href="#journal">☾ Mood Journal</a>
          <a href="#timeline">◷ My Timeline</a>
          <a href="#goals">◎ Future Self</a>
          <a href="#insights">✧ AI Insights</a>
          <a href="#analytics">▥ Analytics</a>
        </nav>

        <div className="sidebar-footer">
          <p>Designed for</p>
          <h3>{userName} ♡</h3>
          <button onClick={changeName}>Change Name</button>
        </div>
      </aside>

      {/* Main Dashboard */}
      <main className="main-content">

        {/* Welcome */}
        <section id="home" className="hero">
          <p className="eyebrow">
            YOUR PERSONAL LIFE INTELLIGENCE
          </p>
          <h1>Welcome back, {userName} <span>✦</span></h1>
          <p>
            Your life, your thoughts, your goals.
            One space to understand yourself better.
          </p>
        </section>

        {/* Dashboard Statistics */}
        <section className="stats-grid">
          <div className="stat-card">
            <h3>{entries.length}</h3>
            <p>Journal Entries</p>
          </div>

          <div className="stat-card">
            <h3>{events.length}</h3>
            <p>Life Moments</p>
          </div>

          <div className="stat-card">
            <h3>{goals.length}</h3>
            <p>Future Goals</p>
          </div>

          <div className="stat-card">
            <h3>{completedGoals}</h3>
            <p>Goals Achieved</p>
          </div>
        </section>

        {/* Daily Intention */}
        <section id="intention" className="panel">
          <p className="eyebrow">START WITH PURPOSE</p>
          <h2>Daily Intention ✨</h2>
          <p>What is one thing you want to focus on today?</p>

          <div className="form-group">
            <input
              type="text"
              placeholder="Today, I want to..."
              value={intention}
              onChange={e => setIntention(e.target.value)}
            />
            <button onClick={saveIntention}>
              Save Intention
            </button>
          </div>

          {savedIntention && (
            <div className="saved-item">
              <strong>Today's intention:</strong>
              <p>{savedIntention}</p>
            </div>
          )}
        </section>

        {/* Mood Journal */}
        <section id="journal" className="panel">
          <p className="eyebrow">UNDERSTAND YOURSELF</p>
          <h2>Mood Journal ☾</h2>
          <p>How are you feeling today?</p>

          <div className="mood-options">
            {['Happy', 'Calm', 'Sad', 'Anxious', 'Excited'].map(item => (
              <button
                key={item}
                className={
                  mood === item ? 'mood-btn active' : 'mood-btn'
                }
                onClick={() => setMood(item)}
              >
                {item}
              </button>
            ))}
          </div>

          <textarea
            placeholder="Write whatever is on your mind..."
            value={thought}
            onChange={e => setThought(e.target.value)}
            rows="4"
          />

          <button onClick={saveJournal}>
            Save Journal Entry
          </button>

          <div className="journal-list">
            {entries.map(entry => (
              <div className="journal-entry" key={entry.id}>
                <small>{entry.date} · {entry.mood}</small>
                <p>{entry.thought}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Personal Timeline */}
        <section id="timeline" className="panel timeline">
          <p className="eyebrow">YOUR STORY SO FAR</p>
          <h2>My Personal Timeline ◷</h2>
          <p>Capture the moments that make your life meaningful.</p>

          <label>Event Title</label>
          <input
            type="text"
            placeholder="e.g. Started my MTech journey"
            value={eventTitle}
            onChange={e => setEventTitle(e.target.value)}
          />

          <label>Description</label>
          <textarea
            placeholder="Describe this special moment..."
            value={eventDescription}
            onChange={e => setEventDescription(e.target.value)}
            rows="3"
          />

          <label>Date</label>
          <input
            type="date"
            value={eventDate}
            onChange={e => setEventDate(e.target.value)}
          />

          <button onClick={saveEvent}>
            Add to Timeline
          </button>

          <div className="timeline-list">
            {events.map(event => (
              <div className="timeline-entry" key={event.id}>
                <small>{event.date}</small>
                <h4>{event.title}</h4>
                <p>{event.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Future Self */}
        <section id="goals" className="panel goals-section">
          <p className="eyebrow">DESIGN YOUR TOMORROW</p>
          <h2>Future Self ✦</h2>
          <p>Your dreams deserve a plan. Add goals and track your progress.</p>

          <div className="goal-form">
            <label>What do you want to achieve?</label>
            <input
              type="text"
              placeholder="e.g. Become a successful AI Engineer"
              value={goalTitle}
              onChange={e => setGoalTitle(e.target.value)}
            />

            <label>Why is this goal important?</label>
            <textarea
              placeholder="Write about your dream..."
              value={goalDescription}
              onChange={e => setGoalDescription(e.target.value)}
              rows="3"
            />

            <label>Target Date</label>
            <input
              type="date"
              value={goalDate}
              onChange={e => setGoalDate(e.target.value)}
            />

            <button onClick={addGoal}>
              + Add My Future Goal
            </button>
          </div>

          <div className="goals-list">
            <h3>My Future Goals</h3>

            {goals.length === 0 && (
              <p className="empty-message">
                Your future goals will appear here.
              </p>
            )}

            {goals.map(goal => (
              <div className="goal-card" key={goal.id}>
                <div className="goal-heading">
                  <div>
                    <h3>{goal.title}</h3>
                    <small>Target: {goal.targetDate}</small>
                  </div>
                  {goal.completed && <span>✓ Completed</span>}
                </div>

                <p>{goal.description}</p>
                <label>Progress: {goal.progress}%</label>

                <input
                  type="range"
                  min="0"
                  max="100"
                  step="5"
                  value={goal.progress}
                  onChange={e =>
                    updateProgress(goal.id, e.target.value)
                  }
                />

                <div className="progress-track">
                  <div
                    className="progress-fill"
                    style={{ width: `${goal.progress}%` }}
                  />
                </div>

                <button
                  className="delete-goal"
                  onClick={() => deleteGoal(goal.id)}
                >
                  Delete Goal
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* AI Insights */}
        <section id="insights" className="panel insights-section">
          <p className="eyebrow">YOUR PERSONAL PATTERNS</p>
          <h2>AI Insights ✧</h2>
          <p>Discover what your personal activity says about your journey.</p>

          <div className="insight-card">
            <span className="insight-icon">✦</span>
            <h3>Your Personal Insight</h3>
            <p>{getInsight()}</p>
          </div>

          <div className="insight-stats">
            <div>
              <h3>{mostCommonMood || '—'}</h3>
              <p>Most frequent mood</p>
            </div>

            <div>
              <h3>{averageProgress}%</h3>
              <p>Average goal progress</p>
            </div>

            <div>
              <h3>{entries.length}</h3>
              <p>Total reflections</p>
            </div>
          </div>

          <p className="insight-note">
            These insights use simple rules based on your saved app activity.
            They are not a medical or psychological assessment.
          </p>
        </section>

        {/* Analytics */}
        <section id="analytics" className="panel analytics-section">
          <p className="eyebrow">YOUR LIFE AT A GLANCE</p>
          <h2>Analytics & Charts 📊</h2>
          <p>Visualize your personal growth and daily patterns.</p>

          <div className="analytics-cards">
            <div className="analytics-card">
              <h3>{entries.length}</h3>
              <p>Total Journal Entries</p>
            </div>

            <div className="analytics-card">
              <h3>{goals.length}</h3>
              <p>Total Goals</p>
            </div>

            <div className="analytics-card">
              <h3>{completedGoals}</h3>
              <p>Completed Goals</p>
            </div>
          </div>

          <div className="chart-panel">
            <h3>Mood Distribution</h3>

            {Object.keys(moodCounts).length === 0 && (
              <p>
                No mood data yet. Add journal entries to see your chart.
              </p>
            )}

            {Object.entries(moodCounts).map(([name, count]) => {
              const maxCount = Math.max(
                ...Object.values(moodCounts),
                1
              )

              return (
                <div className="chart-row" key={name}>
                  <div className="chart-label">
                    <span>{name}</span>
                    <span>{count}</span>
                  </div>

                  <div className="chart-track">
                    <div
                      className="chart-fill"
                      style={{
                        width: `${(count / maxCount) * 100}%`
                      }}
                    />
                  </div>
                </div>
              )
            })}
          </div>

          <div className="chart-panel">
            <h3>Future Goals Progress</h3>

            {goals.length === 0 && (
              <p>Add future goals to see your progress chart.</p>
            )}

            {goals.map(goal => (
              <div className="chart-row" key={goal.id}>
                <div className="chart-label">
                  <span>{goal.title}</span>
                  <span>{goal.progress}%</span>
                </div>

                <div className="chart-track">
                  <div
                    className="chart-fill"
                    style={{ width: `${goal.progress}%` }}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="analytics-summary">
            <h3>Your Growth Summary</h3>
            <p>
              You have recorded {entries.length} journal entries,
              created {goals.length} goals and completed {completedGoals} goals.
            </p>
            <p>Average goal progress: {averageProgress}%</p>
          </div>
        </section>

        {/* Footer */}
        <footer className="app-footer">
          <p>ECHO · Your story is still being written. ♡</p>
          <small>Made with care for {userName}</small>
        </footer>

      </main>
    </div>
  )
}

export default App
