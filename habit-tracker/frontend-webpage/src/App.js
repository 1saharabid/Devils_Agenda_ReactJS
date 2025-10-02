import React from 'react';
import { BrowserRouter as Router, Switch, Route, Link } from 'react-router-dom';
import Calendar from './components/Calendar';
import TodoList from './components/TodoList';
import Reminders from './components/Reminders';
import HabitTracker from './components/HabitTracker';
import MyTodoList from './components/MyTodoList';
import './styles/App.css';

function App() {
    const Dashboard = () => (
        <div className="dashboard-grid">
            <div className="profile">Profile</div>
            <div className="calendar">
                <h3>Calendar</h3>
                <Calendar />
            </div>
            <div className="sidebar">Pet</div>
            <div className="todo">
                <Link to="/mytodolist">
                    <button className="todo-header-btn">To-do</button>
                </Link>
                <TodoList />
            </div>
            <div className="reminders">
                <h3>Reminders</h3>
                <Reminders />
            </div>
            <div className="habit">
                <h3>Habit Tracker</h3>
                <HabitTracker />
            </div>
        </div>
    );

    return (
        <Router>
            <Switch>
                <Route exact path="/" component={Dashboard} />
                <Route path="/mytodolist" component={MyTodoList} />
            </Switch>
        </Router>
    );

    return (
        <Router>
            <Switch>
                <Route exact path="/mytodolist" component={MyTodoList} />
                <Route path="/" component={Dashboard} />
            </Switch>
        </Router>
    );
}

export default App;