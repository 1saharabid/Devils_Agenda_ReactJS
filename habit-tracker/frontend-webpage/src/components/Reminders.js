import React, { useState, useEffect } from 'react';

const Reminders = () => {
  const [reminders, setReminders] = useState([]);
  const [reminder, setReminder] = useState('');

  const addReminder = () => {
    if (reminder.trim()) {
      setReminders([...reminders, { text: reminder, completed: false }]);
      setReminder('');
    }
  };

  const toggleReminderCompletion = (index) => {
    setReminders(reminders.map((r, i) =>
      i === index ? { ...r, completed: !r.completed } : r
    ));
  };

  const removeReminder = (index) => {
    setReminders(reminders.filter((_, i) => i !== index));
  };

  useEffect(() => {
    const savedReminders = localStorage.getItem('myReminders');
    if (savedReminders) {
      setReminders(JSON.parse(savedReminders));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('myReminders', JSON.stringify(reminders));
  }, [reminders]);

  return (
    <div className="reminder-container">
      <input
        type="text"
        value={reminder}
        onChange={(e) => setReminder(e.target.value)}
        placeholder="Add a new reminder"
      />
      <button onClick={addReminder}>Add Reminder</button>

      <ul>
        {reminders.map((r, index) => (
          <li
            key={index}
            style={{ textDecoration: r.completed ? 'line-through' : 'none' }}
          >
            {r.text}
            <button onClick={() => toggleReminderCompletion(index)}>
              {r.completed ? 'Undo' : 'Complete'}
            </button>
            <button onClick={() => removeReminder(index)}>Remove</button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Reminders;
    





/*const Reminders = () => {
    const reminders = [
        { id: 1, text: 'Doctor appointment at 3 PM', href: '#' },
        { id: 2, text: 'Meeting with team at 10 AM', href: '#' },
        { id: 3, text: 'Grocery shopping', href: '#' },
        { id: 4, text: 'Call mom', href: '#' },
    ];

    return (
        <div>
            <h2>Reminders</h2>
            <ul>
                {reminders.map(reminder => (
                    <li key={reminder.id}>
                        <a href={reminder.href}>{reminder.text}</a>
                    </li>
                ))}
            </ul>
        </div>
    );
}; */ 