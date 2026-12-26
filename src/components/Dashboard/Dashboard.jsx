import React, { useState, useEffect } from 'react';
import { collection, addDoc, getDocs, updateDoc, deleteDoc, doc, query, where, orderBy } from 'firebase/firestore';
import { db } from '../../firebase/firebase';
import { Plus, Calendar, CheckSquare, TrendingUp } from 'lucide-react';
import TaskForm from './TaskForm.jsx';
import TaskList from './TaskList.jsx';
import CalendarView from './CalendarView.jsx';
import ProgressStats from './ProgressStats.jsx';
import './Dashboard.css';

const Dashboard = ({ user }) => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showTaskForm, setShowTaskForm] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [activeView, setActiveView] = useState('dashboard');

  useEffect(() => {
    if (user) {
      fetchTasks();
    }
  }, [user]);

  const fetchTasks = async () => {
    try {
      const q = query(
        collection(db, 'tasks'),
        where('userId', '==', user.uid),
        orderBy('createdAt', 'desc')
      );
      const querySnapshot = await getDocs(q);
      const tasksData = querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setTasks(tasksData);
    } catch (error) {
      console.error('Error fetching tasks:', error);
    } finally {
      setLoading(false);
    }
  };

  const addTask = async (taskData) => {
    try {
      const docRef = await addDoc(collection(db, 'tasks'), {
        ...taskData,
        userId: user.uid,
        completed: false,
        createdAt: new Date()
      });
      
      const newTask = {
        id: docRef.id,
        ...taskData,
        userId: user.uid,
        completed: false,
        createdAt: new Date()
      };
      
      setTasks([newTask, ...tasks]);
      setShowTaskForm(false);
    } catch (error) {
      console.error('Error adding task:', error);
    }
  };

  const updateTask = async (taskId, updates) => {
    try {
      await updateDoc(doc(db, 'tasks', taskId), updates);
      setTasks(tasks.map(task => 
        task.id === taskId ? { ...task, ...updates } : task
      ));
      setEditingTask(null);
      setShowTaskForm(false);
    } catch (error) {
      console.error('Error updating task:', error);
    }
  };

  const deleteTask = async (taskId) => {
    try {
      await deleteDoc(doc(db, 'tasks', taskId));
      setTasks(tasks.filter(task => task.id !== taskId));
    } catch (error) {
      console.error('Error deleting task:', error);
    }
  };

  const toggleTaskComplete = async (taskId) => {
    const task = tasks.find(t => t.id === taskId);
    await updateTask(taskId, { completed: !task.completed });
  };

  const handleEditTask = (task) => {
    setEditingTask(task);
    setShowTaskForm(true);
  };

  const handleCloseForm = () => {
    setShowTaskForm(false);
    setEditingTask(null);
  };

  if (loading) {
    return (
      <div className="loading">
        <div className="spinner"></div>
        <p>Loading your dashboard...</p>
      </div>
    );
  }

  return (
    <div className="dashboard">
      <div className="container">
        <div className="dashboard-header">
          <div className="welcome-section">
            <h1>Welcome back, {user.displayName || user.email}!</h1>
            <p>Let's make today productive</p>
          </div>
          
          <div className="dashboard-nav">
            <button 
              className={`nav-btn ${activeView === 'dashboard' ? 'active' : ''}`}
              onClick={() => setActiveView('dashboard')}
            >
              <CheckSquare size={20} />
              Dashboard
            </button>
            <button 
              className={`nav-btn ${activeView === 'calendar' ? 'active' : ''}`}
              onClick={() => setActiveView('calendar')}
            >
              <Calendar size={20} />
              Calendar
            </button>
            <button 
              className={`nav-btn ${activeView === 'progress' ? 'active' : ''}`}
              onClick={() => setActiveView('progress')}
            >
              <TrendingUp size={20} />
              Progress
            </button>
          </div>
        </div>

        {activeView === 'dashboard' && (
          <div className="dashboard-content">
            <div className="dashboard-actions">
              <button 
                className="btn btn-primary"
                onClick={() => setShowTaskForm(true)}
              >
                <Plus size={20} />
                Add New Task
              </button>
            </div>

            <TaskList 
              tasks={tasks}
              onToggleComplete={toggleTaskComplete}
              onEditTask={handleEditTask}
              onDeleteTask={deleteTask}
            />
          </div>
        )}

        {activeView === 'calendar' && (
          <CalendarView tasks={tasks} />
        )}

        {activeView === 'progress' && (
          <ProgressStats tasks={tasks} />
        )}

        {showTaskForm && (
          <TaskForm
            task={editingTask}
            onSubmit={editingTask ? 
              (data) => updateTask(editingTask.id, data) : 
              addTask
            }
            onClose={handleCloseForm}
          />
        )}
      </div>
    </div>
  );
};

export default Dashboard;