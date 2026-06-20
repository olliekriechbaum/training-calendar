export const ACTIVITY_TYPES = {
  run: { label: 'Run', bg: '#E6F1FB', color: '#0C447C' },
  crossfit: { label: 'Crossfit', bg: '#FAECE7', color: '#712B13' },
  swim: { label: 'Swim', bg: '#E1F5EE', color: '#085041' },
  bike: { label: 'Bike', bg: '#FAEEDA', color: '#633806' },
  social: { label: 'Social sport', bg: '#EEEDFE', color: '#3C3489' }
}

export const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']

export const LIFTS = ['Bench press', 'Deadlift', 'Front squat', 'Back squat', 'Power clean', 'Push press']

export const PLAN_START = new Date(2026, 5, 22)

export const HARDCODED_PLAN = [
  { week: 3, startDate: '2026-06-22', label: 'Base building', runs: [
    { day: 'Tuesday', type: 'run', detail: { description: 'Intervals: warm up 1km easy. 5×1km at 4:25-4:35/km (HR 172-182bpm) with 2 min jog recovery. Cool down 1km.', km: 8 } },
    { day: 'Wednesday', type: 'run', detail: { description: 'Easy run at 5:30-5:50/km (HR 130-145bpm). Genuinely easy — crossfit this afternoon.', km: 6 } },
    { day: 'Thursday', type: 'run', detail: { description: 'Tempo: warm up 1.5km. 5km at 4:45-4:55/km (HR 162-172bpm). Cool down 1.5km.', km: 9 } },
    { day: 'Sunday', type: 'run', detail: { description: 'Long run at easy effort 5:25-5:45/km (HR 138-152bpm). Aim for 80-85 mins. Take a gel at 45 mins.', km: 14 } }
  ]},
  { week: 4, startDate: '2026-06-29', label: 'Peak building', runs: [
    { day: 'Tuesday', type: 'run', detail: { description: 'Intervals: warm up 1km. 6×1km at 4:22-4:32/km (HR 172-182bpm) with 90 sec jog recovery. Cool down 1km.', km: 9 } },
    { day: 'Wednesday', type: 'run', detail: { description: 'Easy run at 5:30-5:50/km (HR 130-145bpm). Keep it easy — big week of training.', km: 6 } },
    { day: 'Thursday', type: 'run', detail: { description: 'Race pace: warm up 2km easy. 6km at goal race pace 5:27/km (HR 158-168bpm). Cool down 2km.', km: 10 } },
    { day: 'Sunday', type: 'run', detail: { description: 'Long run at easy effort 5:25-5:45/km (HR 140-155bpm). Aim for 90 mins. Gels at 40 and 75 mins.', km: 16 } }
  ]},
  { week: 5, startDate: '2026-07-06', label: 'Peak building', runs: [
    { day: 'Tuesday', type: 'run', detail: { description: 'Intervals: warm up 1km. 3×2km at 4:20-4:30/km (HR 170-180bpm) with 2 min jog recovery. Cool down 1km.', km: 10 } },
    { day: 'Wednesday', type: 'run', detail: { description: 'Easy run at 5:30-5:50/km (HR 130-145bpm). Flat route preferred — legs accumulating fatigue.', km: 6 } },
    { day: 'Thursday', type: 'run', detail: { description: 'Race pace: warm up 2km easy. 8km at goal race pace 5:27/km (HR 158-168bpm). Cool down 1km.', km: 11 } },
    { day: 'Sunday', type: 'run', detail: { description: 'Long run at easy effort 5:22-5:42/km (HR 140-155bpm). Aim for 95-100 mins.', km: 17 } }
  ]},
  { week: 6, startDate: '2026-07-13', label: 'Peak week', runs: [
    { day: 'Tuesday', type: 'run', detail: { description: 'Intervals: warm up 1km. 4×2km at 4:20-4:30/km (HR 172-182bpm) with 90 sec jog recovery. Cool down 1km.', km: 11 } },
    { day: 'Wednesday', type: 'run', detail: { description: 'Easy run at 5:35-5:50/km (HR 130-145bpm). Non-negotiably easy — big Thursday ahead.', km: 6 } },
    { day: 'Thursday', type: 'run', detail: { description: 'Race pace: warm up 2km easy. 10km at goal race pace 5:27/km (HR 158-168bpm). Cool down 1km. The confidence session.', km: 13 } },
    { day: 'Sunday', type: 'run', detail: { description: 'Long run at easy effort 5:20-5:40/km (HR 142-157bpm). Aim for 100-105 mins. Peak long run. Gels at 40 and 75 mins. Wear race kit.', km: 18 } }
  ]},
  { week: 7, startDate: '2026-07-20', label: 'Consolidation', runs: [
    { day: 'Tuesday', type: 'run', detail: { description: 'Intervals: warm up 1km. 5×1km at 4:18-4:28/km (HR 173-183bpm) with 90 sec jog recovery. Cool down 1km.', km: 9 } },
    { day: 'Wednesday', type: 'run', detail: { description: 'Easy run at 5:35-5:55/km (HR 130-145bpm). Volume drops this week. Resist the urge to do more.', km: 5 } },
    { day: 'Thursday', type: 'run', detail: { description: 'Race pace: warm up 2km easy. 6km at goal race pace 5:27/km (HR 158-168bpm). Cool down 2km.', km: 10 } },
    { day: 'Sunday', type: 'run', detail: { description: 'Long run at easy effort 5:25-5:45/km (HR 138-152bpm). Aim for 80 mins.', km: 14 } }
  ]},
  { week: 8, startDate: '2026-07-27', label: 'Taper', runs: [
    { day: 'Tuesday', type: 'run', detail: { description: 'Intervals: warm up 1km. 4×1km at 4:18-4:28/km (HR 173-183bpm) with 2 min jog recovery. Cool down 1km.', km: 7 } },
    { day: 'Wednesday', type: 'run', detail: { description: 'Easy run at 5:35-5:55/km (HR 130-145bpm). 25-30 mins only.', km: 4 } },
    { day: 'Thursday', type: 'run', detail: { description: 'Race pace: warm up 1.5km easy. 4km at goal race pace 5:27/km. Cool down 1.5km.', km: 7 } },
    { day: 'Sunday', type: 'run', detail: { description: 'Easy run at 5:35-5:55/km (HR 135-148bpm). 50 mins only. Last longer run before race day.', km: 8 } }
  ]},
  { week: 9, startDate: '2026-08-03', label: 'Race week', runs: [
    { day: 'Tuesday', type: 'run', detail: { description: 'Easy shakeout at 5:40-6:00/km. 30 mins only. Flat route. No effort whatsoever.', km: 5 } },
    { day: 'Wednesday', type: 'run', detail: { description: 'Activation: 20 min easy with 4×20 sec strides at race pace. Skip crossfit this afternoon.', km: 4 } },
    { day: 'Thursday', type: 'run', detail: { description: '15 min very easy jog only. Stay off your feet for the rest of the day.', km: 3 } },
    { day: 'Sunday', type: 'run', detail: { description: 'Race day — Auckland Half Marathon. Start conservative on the climbs. Run by effort not pace on hills. Goal: 1:55. You have done the work.', km: 21 } }
  ]}
]