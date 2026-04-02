import { useState } from 'react';
import './HomePage.css';

function HomePage() {
  const [confrontationMode, setConfrontationMode] = useState(false);

  return (
    <div className="home-page">
      {/* 顶部快捷操作栏 */}
      <div className="quick-actions">
        <button className="quick-action-btn">🚀 快速巡检</button>
        <button className="quick-action-btn">👤 快速跟踪</button>
        <button className="quick-action-btn">🔍 快速搜寻</button>
        <button 
          className={`quick-action-btn mode-switch ${confrontationMode ? 'active' : ''}`}
          onClick={() => setConfrontationMode(!confrontationMode)}
        >
          {confrontationMode ? '⚠️ 对抗模式开启' : '🛡️ 对抗模式关闭'}
        </button>
      </div>

      <div className="dashboard-content">
        {/* 机器人状态卡片 */}
        <div className="robot-status-card">
          <div className="card-header">机器人实时状态</div>
          <div className="robot-3d-preview">
            <div className="placeholder-3d">
              <div className="robot-model">🤖</div>
              <p>3D 模型预览区域</p>
              <small>支持 OrbitControls 旋转</small>
            </div>
          </div>
          <div className="battery-section">
            <div className="battery-ring">
              <svg viewBox="0 0 100 100">
                <circle cx="50" cy="50" r="40" fill="none" stroke="#3d3d5c" strokeWidth="8" />
                <circle 
                  cx="50" cy="50" r="40" 
                  fill="none" stroke="#52c41a" strokeWidth="8"
                  strokeDasharray="251.2"
                  strokeDashoffset="25.12"
                  transform="rotate(-90 50 50)"
                />
              </svg>
              <span className="battery-text">90%</span>
            </div>
            <div className="battery-label">电量充足</div>
          </div>
          <div className="pose-info">
            <div className="pose-row">
              <span className="label">x:</span>
              <span className="value">0.28</span>
            </div>
            <div className="pose-row">
              <span className="label">y:</span>
              <span className="value">-0.03</span>
            </div>
            <div className="pose-row">
              <span className="label">z:</span>
              <span className="value">-0.04</span>
            </div>
            <div className="pose-row">
              <span className="label">θ:</span>
              <span className="value">-0.11</span>
            </div>
          </div>
          <div className="task-status">
            <span className="status-badge ready">就绪</span>
            <span className="task-name">当前无任务</span>
          </div>
        </div>

        {/* 传感器融合可视化 */}
        <div className="sensor-viz-card">
          <div className="card-header">传感器融合可视化</div>
          <div className="map-viz-area">
            <div className="placeholder-map">
              <div className="grid-map">
                {/* 模拟栅格地图 */}
                {Array(20).fill(0).map((_, i) => (
                  <div key={i} className="map-row">
                    {Array(30).fill(0).map((_, j) => (
                      <div 
                        key={j} 
                        className={`grid-cell ${Math.random() > 0.8 ? 'occupied' : ''}`}
                      />
                    ))}
                  </div>
                ))}
              </div>
              {/* 机器人位置 */}
              <div className="robot-position">
                <span className="robot-arrow">➤</span>
              </div>
              {/* 路径 */}
              <svg className="path-overlay">
                <polyline 
                  points="50,150 100,150 100,100 150,100 150,50 200,50"
                  fill="none"
                  stroke="#52c41a"
                  strokeWidth="2"
                  strokeDasharray="5,5"
                />
              </svg>
              {/* 对抗物品标记 */}
              <div className="threat-marker" style={{top: '80px', left: '180px'}}>
                ⚠️
              </div>
            </div>
          </div>
          <div className="map-legend">
            <div className="legend-item">
              <span className="legend-color robot"></span>
              <span>机器人位置</span>
            </div>
            <div className="legend-item">
              <span className="legend-color path"></span>
              <span>规划路径</span>
            </div>
            <div className="legend-item">
              <span className="legend-color threat"></span>
              <span>对抗物品</span>
            </div>
          </div>
        </div>
      </div>

      {/* 最近测试记录 + 告警通知 */}
      <div className="bottom-section">
        <div className="test-summary-card">
          <div className="card-header">最近对抗测试摘要</div>
          <div className="test-table">
            <div className="table-header">
              <span>成功率</span>
              <span>类型</span>
              <span>时间</span>
            </div>
            <div className="table-row">
              <span className="text-success">85%</span>
              <span>视觉对抗</span>
              <span>04-01 14:32</span>
            </div>
            <div className="table-row">
              <span className="text-warning">72%</span>
              <span>LiDAR 对抗</span>
              <span>04-01 11:20</span>
            </div>
            <div className="table-row">
              <span className="text-danger">65%</span>
              <span>融合对抗</span>
              <span>03-28 16:45</span>
            </div>
          </div>
        </div>

        <div className="alert-card">
          <div className="card-header">系统告警/通知列表</div>
          <div className="alert-list">
            <div className="alert-item warning">
              <span className="alert-icon">⚠️</span>
              <span className="alert-text">参数错误：未配置对抗策略</span>
              <span className="alert-time">10 分钟前</span>
            </div>
            <div className="alert-item error">
              <span className="alert-icon">❌</span>
              <span className="alert-text">攻击失败：目标丢失</span>
              <span className="alert-time">25 分钟前</span>
            </div>
            <div className="alert-item success">
              <span className="alert-icon">✅</span>
              <span className="alert-text">系统正常运行</span>
              <span className="alert-time">1 小时前</span>
            </div>
          </div>
        </div>
      </div>

      {/* 底部控制按钮 */}
      <div className="main-controls">
        <button className="control-btn large primary">🚀 启动当前任务</button>
        <button className="control-btn large danger">⚡ 紧急停止</button>
      </div>
    </div>
  );
}

export default HomePage;
