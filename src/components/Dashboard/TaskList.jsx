import React, { useState } from 'react';
import { Edit2, Trash2, Calendar, Flag } from 'lucide-react';

const TaskList = ({ tasks, onToggleComplete, onEditTask, onDeleteTask }) => {
  const [filter, setFilter] = useState('all');
  const [sortBy, setSortBy] = useState('dueDate');

  const filteredTasks = tasks.filter(task => {
    if (filter === 'completed') return task.completed;
    if (filter === 'pending') return !task.completed;
    return true;
  });

  const sortedTasks = [...filteredTasks].sort((a, b) => {
    if (sortBy === 'dueDate') {
      return new Date(a.dueDate) - new Date(b.dueDate);
    }
    if (sortBy === 'priority') {
      const priorityOrder = { high: 3, medium: 2, low: 1 };
      return priorityOrder[b.priority] - priorityOrder[a.priority];
    }
    return new Date(b.createdAt) - new Date(a.createdAt);
  });

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  const isOverdue = (dueDate) => {
    return new Date(dueDate) < new Date() && !tasks.find(t => t.dueDate === dueDate)?.completed;
  };

  if (tasks.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-icon">
          <Calendar size={48} />
        </div>
        <h3>No tasks yet</h3>
        <p>Create your first task to get started with your study planning!</p>
      </div>
    );
  }

  return (
    <div className="task-list-container">
      <div className="task-filters">
        <div className="filter-group">
          <label>Filter:</label>
          <select value={filter} onChange={(e) => setFilter(e.target.value)}>
            <option value="all">All Tasks</option>
            <option value="pending">Pending</option>
            <option value="completed">Completed</option>
          </select>
        </div>
        
        <div className="filter-group">
          <label>Sort by:</label>
          <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
            <option value="dueDate">Due Date</option>
            <option value="priority">Priority</option>
            <option value="created">Created</option>
          </select>
        </div>
      </div>

      <div className="task-list">
        {sortedTasks.map(task => (
          <div 
            key={task.id} 
            className={`task-item ${task.completed ? 'completed' : ''} ${isOverdue(task.dueDate) ? 'overdue' : ''}`}
          >
            <div className="task-checkbox">
              <input
                type="checkbox"
                checked={task.completed}
                onChange={() => onToggleComplete(task.id)}
                className="checkbox"
              />
            </div>

            <div className="task-content">
              <div className="task-header">
                <h3 className="task-title">{task.title}</h3>
                <span className={`priority-tag priority-${task.priority}`}>
                  <Flag size={12} />
                  {task.priority}
                </span>
              </div>
              
              {task.description && (
                <p className="task-description">{task.description}</p>
              )}
              
              <div className="task-meta">
                <span className="task-date">
                  <Calendar size={14} />
                  Due: {formatDate(task.dueDate)}
                </span>
                <span className="task-category">{task.category}</span>
              </div>
            </div>

            <div className="task-actions">
              <button 
                className="action-btn edit-btn"
                onClick={() => onEditTask(task)}
                title="Edit task"
              >
                <Edit2 size={16} />
              </button>
              <button 
                className="action-btn delete-btn"
                onClick={() => onDeleteTask(task.id)}
                title="Delete task"
              >
                <Trash2 size={16} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TaskList;