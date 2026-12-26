import React from 'react';
import { CheckSquare, Clock, AlertTriangle, Target } from 'lucide-react';

const ProgressStats = ({ tasks }) => {
  const totalTasks = tasks.length;
  const completedTasks = tasks.filter(task => task.completed).length;
  const pendingTasks = totalTasks - completedTasks;
  const overdueTasks = tasks.filter(task => 
    new Date(task.dueDate) < new Date() && !task.completed
  ).length;

  const completionRate = totalTasks > 0 ? (completedTasks / totalTasks) * 100 : 0;

  const priorityStats = {
    high: tasks.filter(task => task.priority === 'high').length,
    medium: tasks.filter(task => task.priority === 'medium').length,
    low: tasks.filter(task => task.priority === 'low').length
  };

  const categoryStats = tasks.reduce((acc, task) => {
    acc[task.category] = (acc[task.category] || 0) + 1;
    return acc;
  }, {});

  const weeklyProgress = () => {
    const today = new Date();
    const weekAgo = new Date(today.getTime() - 7 * 24 * 60 * 60 * 1000);
    
    const thisWeekCompleted = tasks.filter(task => 
      task.completed && 
      task.createdAt && 
      new Date(task.createdAt.seconds * 1000) >= weekAgo
    ).length;
    
    return thisWeekCompleted;
  };

  return (
    <div className="progress-stats">
      <div className="stats-overview">
        <h2>Your Progress Overview</h2>
        
        <div className="stats-grid">
          <div className="stat-card total">
            <div className="stat-icon total">
              <Target size={24} />
            </div>
            <div className="stat-info">
              <h3>{totalTasks}</h3>
              <p>Total Tasks</p>
            </div>
          </div>

          <div className="stat-card completed">
            <div className="stat-icon completed">
              <CheckSquare size={24} />
            </div>
            <div className="stat-info">
              <h3>{completedTasks}</h3>
              <p>Completed</p>
            </div>
          </div>

          <div className="stat-card pending">
            <div className="stat-icon pending">
              <Clock size={24} />
            </div>
            <div className="stat-info">
              <h3>{pendingTasks}</h3>
              <p>Pending</p>
            </div>
          </div>

          <div className="stat-card overdue">
            <div className="stat-icon overdue">
              <AlertTriangle size={24} />
            </div>
            <div className="stat-info">
              <h3>{overdueTasks}</h3>
              <p>Overdue</p>
            </div>
          </div>
        </div>
      </div>

      <div className="progress-section">
        <div className="progress-card">
          <h3>Overall Completion Rate</h3>
          <div className="progress-circle">
            <div className="circle-progress" style={{ '--progress': completionRate }}>
              <span className="progress-text">{Math.round(completionRate)}%</span>
            </div>
          </div>
          <p>You've completed {completedTasks} out of {totalTasks} tasks</p>
        </div>

        <div className="progress-card">
          <h3>This Week's Activity</h3>
          <div className="weekly-stat">
            <div className="weekly-number">{weeklyProgress()}</div>
            <p>Tasks completed this week</p>
          </div>
        </div>
      </div>

      <div className="charts-section">
        <div className="chart-card">
          <h3>Tasks by Priority</h3>
          <div className="priority-chart">
            <div className="priority-bar">
              <div className="bar-label">High</div>
              <div className="bar">
                <div 
                  className="bar-fill high" 
                  style={{ width: `${totalTasks > 0 ? (priorityStats.high / totalTasks) * 100 : 0}%` }}
                ></div>
              </div>
              <div className="bar-value">{priorityStats.high}</div>
            </div>
            <div className="priority-bar">
              <div className="bar-label">Medium</div>
              <div className="bar">
                <div 
                  className="bar-fill medium" 
                  style={{ width: `${totalTasks > 0 ? (priorityStats.medium / totalTasks) * 100 : 0}%` }}
                ></div>
              </div>
              <div className="bar-value">{priorityStats.medium}</div>
            </div>
            <div className="priority-bar">
              <div className="bar-label">Low</div>
              <div className="bar">
                <div 
                  className="bar-fill low" 
                  style={{ width: `${totalTasks > 0 ? (priorityStats.low / totalTasks) * 100 : 0}%` }}
                ></div>
              </div>
              <div className="bar-value">{priorityStats.low}</div>
            </div>
          </div>
        </div>

        <div className="chart-card">
          <h3>Tasks by Category</h3>
          <div className="category-list">
            {Object.entries(categoryStats).map(([category, count]) => (
              <div key={category} className="category-item">
                <span className="category-name">{category}</span>
                <span className="category-count">{count}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProgressStats;