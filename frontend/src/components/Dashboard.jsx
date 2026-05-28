import React from 'react';
import './Dashboard.css';
import { BarChart3, MessageSquare, BookOpen, TrendingUp } from 'lucide-react';

export function Dashboard({ stats }) {
  return (
    <div className="dashboard-stats">
      <h2 className="section-title">Dashboard Overview</h2>
      
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon chat-icon">
            <MessageSquare size={24} />
          </div>
          <div className="stat-content">
            <p className="stat-label">Total Chat</p>
            <p className="stat-value">{stats?.totalChats || 0}</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon kb-icon">
            <BookOpen size={24} />
          </div>
          <div className="stat-content">
            <p className="stat-label">Knowledge Base</p>
            <p className="stat-value">{stats?.kbArticles || 0}</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon time-icon">
            <TrendingUp size={24} />
          </div>
          <div className="stat-content">
            <p className="stat-label">Avg Response Time</p>
            <p className="stat-value">{stats?.avgResponseTime || 0}s</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon today-icon">
            <BarChart3 size={24} />
          </div>
          <div className="stat-content">
            <p className="stat-label">Hari Ini</p>
            <p className="stat-value">{stats?.today || 0}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
