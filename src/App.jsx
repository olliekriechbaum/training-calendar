import { useState, useEffect } from 'react'
import { DAYS, ACTIVITY_TYPES, LIFTS, HARDCODED_PLAN, PLAN_START } from './data'

const STORAGE_KEY = 'trainingCalendar'

function getWeekStart(offset) {
  const d = new Date(PLAN_START)
  d.setDate(d.getDate() + offset * 7)
  return d
}

function getWeekKey(offset) {
  return 'w' + offset
}

function weekLabel(offset) {
  const d = getWeekStart(offset)
  const end = new Date(d)
  end.setDate(end.getDate() + 6)
  const fmt = dt => dt.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })
  return fmt(d) + ' – ' + fmt(end)
}

function getPlanWeek(offset) {
  return HARDCODED_PLAN.find(w => {
    const planStart = new Date(w.startDate)
    const weekStart = getWeekStart(offset)
    return planStart.toDateString() === weekStart.toDateString()
  })
}

function initWeek(offset) {
  const planWeek = getPlanWeek(offset)
  const runs = planWeek ? planWeek.runs.map((r, i) => ({
    id: 'w' + offset + 'r' + i,
    day: r.day,
    type: r.type,
    detail: r.detail,
    filled: true,
    completed: false
  })) : []
  return runs
}

function loadStorage() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : {}
  } catch { return {} }
}

function saveStorage(data) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
}

export default function App() {
  const [weekOffset, setWeekOffset] = useState(0)
  const [allWeeks, setAllWeeks] = useState(() => {
    const stored = loadStorage()
    if (!stored['w0']) stored['w0'] = initWeek(0)
    return stored
  })
  const [selectedId, setSelectedId] = useState(null)
  const [modal, setModal] = useState(null)

  useEffect(() => {
    saveStorage(allWeeks)
  }, [allWeeks])

  const activities = allWeeks[getWeekKey(weekOffset)] || []

  useEffect(() => {
    const key = getWeekKey(weekOffset)
    if (!allWeeks[key]) {
      const init = initWeek(weekOffset)
      setAllWeeks(prev => ({ ...prev, [key]: init }))
    }
  }, [weekOffset])

  function setActivities(acts) {
    const key = getWeekKey(weekOffset)
    setAllWeeks(prev => {
      const updated = { ...prev, [key]: acts }
      saveStorage(updated)
      return updated
    })
  }

 function handleCardTap(activity) {
    if (selectedId) {
      const updated = activities.map(a => a.id === selectedId ? { ...a, day: activity.day } : a)
      setActivities(updated)
      setSelectedId(null)
      return
    }
    if (activity.type === 'crossfit' || activity.type === 'swim' || activity.type === 'bike') {
      setModal({ type: 'detail', activity })
    } else if (activity.type === 'social') {
      setModal({ type: 'social', activity })
    }
  }

  function handleMoveSelect(e, activity) {
    e.stopPropagation()
    if (selectedId === activity.id) { setSelectedId(null); return }
    setSelectedId(activity.id)
  }

  function handleDayTap(day) {
    if (!selectedId) return
    const updated = activities.map(a => a.id === selectedId ? { ...a, day } : a)
    setActivities(updated)
    setSelectedId(null)
  }

  function handleAddActivity(day, type) {
    const id = 'custom' + Date.now()
    const newActivity = { id, day, type, detail: null, filled: false, completed: false }
    const updated = [...activities, newActivity]
    setActivities(updated)
    setModal(null)
    if (type === 'social') {
      setModal({ type: 'social', activity: newActivity })
    }
  }

  function handleSaveDetail(id, detail) {
    const updated = activities.map(a => a.id === id ? { ...a, detail, filled: true } : a)
    setActivities(updated)
    setModal(null)
  }

  function handleSaveSocial(id, name) {
    const updated = activities.map(a => a.id === id ? { ...a, detail: { name }, filled: true } : a)
    setActivities(updated)
    setModal(null)
  }

  function handleDeleteActivity(id) {
    const updated = activities.filter(a => a.id !== id)
    setActivities(updated)
    setModal(null)
  }

  function toggleComplete(id) {
    const updated = activities.map(a => a.id === id ? { ...a, completed: !a.completed } : a)
    setActivities(updated)
  }

const runKm = activities
    .filter(a => a.filled && a.detail && a.type === 'run')
    .reduce((s, a) => s + parseFloat(a.detail.km || 0), 0)

  const swimKm = activities
    .filter(a => a.filled && a.detail && a.type === 'swim')
    .reduce((s, a) => s + parseFloat(a.detail.distance || 0), 0)

  const bikeKm = activities
    .filter(a => a.filled && a.detail && a.type === 'bike')
    .reduce((s, a) => s + parseFloat(a.detail.distance || 0), 0)

  const crossfitSessions = activities.filter(a => a.type === 'crossfit' && a.filled)

  const s = {
    wrap: { maxWidth: 480, margin: '0 auto', padding: '1rem', fontFamily: 'system-ui, sans-serif' },
    nav: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' },
    wlabel: { fontSize: 14, fontWeight: 500 },
    banner: { fontSize: 12, color: '#185FA5', background: '#E6F1FB', padding: '8px 10px', borderRadius: 8, marginBottom: 10 },
    dayBlock: { border: '0.5px solid #ddd', borderRadius: 12, padding: '10px 12px', marginBottom: 8, background: '#fff' },
    dayBlockTarget: { border: '1.5px solid #185FA5', borderRadius: 12, padding: '10px 12px', marginBottom: 8, background: '#fff' },
    dayTop: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 6 },
    dayName: { fontSize: 13, fontWeight: 500 },
    addBtn: { background: 'none', border: '0.5px solid #ccc', borderRadius: 6, width: 26, height: 26, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', fontSize: 16, color: '#888' },
    card: { borderRadius: 8, padding: '8px 10px', marginBottom: 5, cursor: 'pointer' },
    cardTitle: { fontSize: 12, fontWeight: 500 },
    cardSub: { fontSize: 11, opacity: 0.85, marginTop: 2, lineHeight: 1.4 },
    empty: { fontSize: 11, color: '#aaa', padding: '2px 0' },
    summary: { border: '0.5px solid #ddd', borderRadius: 12, padding: '1rem', marginTop: '1.25rem' },
    srow: { display: 'flex', justifyContent: 'space-between', fontSize: 13, padding: '5px 0', borderTop: '0.5px solid #eee' },
    overlay: { position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.45)', display: 'flex', alignItems: 'flex-end', zIndex: 100 },
    sheet: { background: '#fff', borderRadius: '16px 16px 0 0', padding: '1.25rem', width: '100%', maxWidth: 480, margin: '0 auto' },
    flabel: { fontSize: 13, color: '#888', marginBottom: 4, display: 'block' },
    fwrap: { marginBottom: '1rem' },
    sheetBtns: { display: 'flex', gap: 8, marginTop: '0.75rem' }
  }

  return (
    <div style={s.wrap}>
      <div style={s.nav}>
        <button onClick={() => { setWeekOffset(w => w - 1); setSelectedId(null) }}>←</button>
        <span style={s.wlabel}>{weekLabel(weekOffset)}</span>
        <button onClick={() => { setWeekOffset(w => w + 1); setSelectedId(null) }}>→</button>
      </div>

      {selectedId && (
        <div style={s.banner}>
          Moving {ACTIVITY_TYPES[activities.find(a => a.id === selectedId)?.type]?.label} — tap a day to place it, or tap the card again to cancel
        </div>
      )}

      {DAYS.map(day => {
        const dayActs = activities.filter(a => a.day === day)
        return (
          <div
            key={day}
            style={selectedId ? s.dayBlockTarget : s.dayBlock}
            onClick={() => handleDayTap(day)}
          >
            <div style={s.dayTop}>
              <span style={s.dayName}>{day}</span>
              <button
                style={s.addBtn}
                onClick={e => { e.stopPropagation(); setModal({ type: 'picker', day }) }}>
                +
              </button>
            </div>
            {dayActs.length === 0 && (
              <div style={s.empty}>{selectedId ? 'Tap here to place it' : 'Nothing planned'}</div>
            )}
            {dayActs.map(a => {
              const t = ACTIVITY_TYPES[a.type]
              const isSelected = selectedId === a.id
              let sub = ''
              if (a.type === 'run' && a.detail) sub = a.detail.km + ' km'
              if (a.type === 'crossfit') sub = a.filled ? (a.detail.lift + ' · ' + a.detail.sets + '×' + a.detail.reps + ' @ ' + a.detail.pct1rm + '%') : 'Tap to log details'
              if (a.type === 'swim' || a.type === 'bike') sub = a.filled ? (a.detail.distance + ' km') : 'Tap to log details'
              if (a.type === 'social' && a.detail) sub = a.detail.name

              return (
                <div
                  key={a.id}
                  style={{
                    ...s.card,
                    background: t.bg,
                    outline: isSelected ? '2px solid #185FA5' : 'none',
                    opacity: a.completed ? 0.5 : 1
                  }}
                  onClick={e => { e.stopPropagation(); handleCardTap(a) }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
  <div style={{ flex: 1 }}>
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
      <div style={{ ...s.cardTitle, color: t.color, display: 'flex', alignItems: 'center', gap: 6 }}>
        {t.label}
        {a.completed && <span style={{ fontSize: 10, background: t.color, color: t.bg, padding: '1px 5px', borderRadius: 4 }}>Done</span>}
      </div>
      <button
        onClick={e => handleMoveSelect(e, a)}
        style={{ background: 'none', border: 'none', cursor: 'pointer', color: t.color, opacity: 0.6, fontSize: 14, padding: '0 2px' }}
        aria-label="Move activity">
        ⇄
      </button>
    </div>
    {sub && <div style={{ ...s.cardSub, color: t.color }}>{sub}</div>}
    {a.type === 'run' && a.detail && (
      <div style={{ ...s.cardSub, color: t.color }}>{a.detail.description}</div>
    )}
  </div>
  {a.type === 'run' && (
    <button
      onClick={e => { e.stopPropagation(); toggleComplete(a.id) }}
      style={{
        background: a.completed ? t.color : 'none',
        border: '1.5px solid ' + t.color,
        borderRadius: '50%',
        width: 22,
        height: 22,
        cursor: 'pointer',
        flexShrink: 0,
        marginLeft: 8,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: a.completed ? t.bg : t.color,
        fontSize: 12
      }}>
      {a.completed ? '✓' : ''}
    </button>
  )}
</div>
                </div>
              )
            })}
          </div>
        )
      })}

      <div style={s.summary}>
        <div style={{ fontSize: 13, fontWeight: 500, marginBottom: 6 }}>Week summary</div>
        {runKm > 0 && (
          <div style={{ ...s.srow, borderTop: 'none' }}>
            <span style={{ color: '#888' }}>Running</span>
            <span>{Math.round(runKm)} km</span>
          </div>
        )}
        {swimKm > 0 && (
          <div style={{ ...s.srow, borderTop: runKm > 0 ? '0.5px solid #eee' : 'none' }}>
            <span style={{ color: '#888' }}>Swimming</span>
            <span>{Math.round(swimKm)} km</span>
          </div>
        )}
        {bikeKm > 0 && (
          <div style={{ ...s.srow }}>
            <span style={{ color: '#888' }}>Cycling</span>
            <span>{Math.round(bikeKm)} km</span>
          </div>
        )}
        {runKm === 0 && swimKm === 0 && bikeKm === 0 && (
          <div style={{ ...s.srow, borderTop: 'none' }}>
            <span style={{ color: '#aaa' }}>No distance logged yet</span>
          </div>
        )}
        {crossfitSessions.length === 0 && (
          <div style={s.srow}><span style={{ color: '#aaa' }}>No crossfit logged yet</span></div>
        )}
        {crossfitSessions.map(cf => (
          <div key={cf.id} style={s.srow}>
            <span style={{ color: '#888' }}>{cf.day.slice(0, 3)} · {cf.detail.lift}</span>
            <span>{cf.detail.sets}×{cf.detail.reps} @ {cf.detail.pct1rm}%</span>
          </div>
        ))}
      </div>

      {modal && (
        <div style={s.overlay} onClick={() => setModal(null)}>
          <div style={s.sheet} onClick={e => e.stopPropagation()}>

            {modal.type === 'picker' && (
              <>
                <div style={{ fontSize: 14, fontWeight: 500, marginBottom: '1rem' }}>Add to {modal.day}</div>
                {['crossfit', 'swim', 'bike', 'social'].map(type => (
                  <button key={type} onClick={() => handleAddActivity(modal.day, type)}
                    style={{ width: '100%', marginBottom: 8, textAlign: 'left', padding: '10px 12px' }}>
                    {ACTIVITY_TYPES[type].label}
                  </button>
                ))}
                <button onClick={() => setModal(null)} style={{ width: '100%', marginTop: 4 }}>Cancel</button>
              </>
            )}

            {modal.type === 'detail' && (
              <DetailForm
                activity={modal.activity}
                onSave={detail => handleSaveDetail(modal.activity.id, detail)}
                onDelete={() => handleDeleteActivity(modal.activity.id)}
                onCancel={() => setModal(null)}
                s={s}
              />
            )}

            {modal.type === 'social' && (
              <SocialForm
                activity={modal.activity}
                onSave={name => handleSaveSocial(modal.activity.id, name)}
                onDelete={() => handleDeleteActivity(modal.activity.id)}
                onCancel={() => setModal(null)}
                s={s}
              />
            )}

          </div>
        </div>
      )}
    </div>
  )
}

function DetailForm({ activity, onSave, onDelete, onCancel, s }) {
  const t = ACTIVITY_TYPES[activity.type]
  const [lift, setLift] = useState(activity.detail?.lift || LIFTS[0])
  const [sets, setSets] = useState(activity.detail?.sets || '')
  const [reps, setReps] = useState(activity.detail?.reps || '')
  const [pct1rm, setPct1rm] = useState(activity.detail?.pct1rm || '')
  const [distance, setDistance] = useState(activity.detail?.distance || '')

  const handleSave = () => {
    if (activity.type === 'crossfit') {
      onSave({ lift, sets, reps, pct1rm })
    } else {
      onSave({ distance })
    }
  }

  return (
    <>
      <div style={{ fontSize: 11, fontWeight: 500, color: t.color, background: t.bg, display: 'inline-block', padding: '2px 8px', borderRadius: 6, marginBottom: 10 }}>{t.label}</div>
      <div style={{ fontSize: 13, color: '#888', marginBottom: '1rem' }}>{activity.day}</div>

      {activity.type === 'crossfit' && (
        <>
          <div style={s.fwrap}>
            <label style={s.flabel}>Main lift</label>
            <select value={lift} onChange={e => setLift(e.target.value)} style={{ width: '100%' }}>
              {LIFTS.map(l => <option key={l} value={l}>{l}</option>)}
            </select>
          </div>
          <div style={s.fwrap}>
            <label style={s.flabel}>Sets</label>
            <input value={sets} onChange={e => setSets(e.target.value)} placeholder="e.g. 5" style={{ width: '100%' }} />
          </div>
          <div style={s.fwrap}>
            <label style={s.flabel}>Reps</label>
            <input value={reps} onChange={e => setReps(e.target.value)} placeholder="e.g. 5" style={{ width: '100%' }} />
          </div>
          <div style={s.fwrap}>
            <label style={s.flabel}>% 1RM</label>
            <input value={pct1rm} onChange={e => setPct1rm(e.target.value)} placeholder="e.g. 80" style={{ width: '100%' }} />
          </div>
        </>
      )}

      {(activity.type === 'swim' || activity.type === 'bike') && (
        <div style={s.fwrap}>
          <label style={s.flabel}>Distance (km)</label>
          <input value={distance} onChange={e => setDistance(e.target.value)} placeholder="e.g. 25" style={{ width: '100%' }} />
        </div>
      )}

      <div style={s.sheetBtns}>
        <button onClick={onDelete} style={{ flex: 1, color: '#e24b4a', borderColor: '#e24b4a' }}>Delete</button>
        <button onClick={onCancel} style={{ flex: 1 }}>Cancel</button>
        <button onClick={handleSave} style={{ flex: 1 }}>Save</button>
      </div>
    </>
  )
}

function SocialForm({ activity, onSave, onDelete, onCancel, s }) {
  const [name, setName] = useState(activity.detail?.name || '')
  return (
    <>
      <div style={{ fontSize: 11, fontWeight: 500, color: '#3C3489', background: '#EEEDFE', display: 'inline-block', padding: '2px 8px', borderRadius: 6, marginBottom: 10 }}>Social sport</div>
      <div style={{ fontSize: 13, color: '#888', marginBottom: '1rem' }}>{activity.day}</div>
      <div style={s.fwrap}>
        <label style={s.flabel}>What are you playing</label>
        <input value={name} onChange={e => setName(e.target.value)} placeholder="e.g. Touch rugby" style={{ width: '100%' }} />
      </div>
      <div style={s.sheetBtns}>
        <button onClick={onDelete} style={{ flex: 1, color: '#e24b4a', borderColor: '#e24b4a' }}>Delete</button>
        <button onClick={onCancel} style={{ flex: 1 }}>Cancel</button>
        <button onClick={() => onSave(name)} style={{ flex: 1 }}>Save</button>
      </div>
    </>
  )
}