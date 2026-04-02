import { useState } from 'react';
import { LeftOutlined, SaveOutlined, ReloadOutlined } from '@ant-design/icons';
import './MapManagePage.css';

function MapManagePage() {
  const [subPage, setSubPage] = useState('new');

  if (subPage === 'list') {
    return (
      <div className="map-manage-page">
        <div className="page-header">
          <h2>地图列表</h2>
          <button className="btn-primary" onClick={() => setSubPage('new')}>+ 新建地图</button>
        </div>
        <div className="map-table-container">
          <table className="map-table">
            <thead>
              <tr>
                <th>地图名称</th>
                <th>创建时间</th>
                <th>尺寸</th>
                <th>状态</th>
                <th>操作</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>办公室 A</td>
                <td>04-01</td>
                <td>45×32m</td>
                <td><span className="status-dot success"></span> 可用</td>
                <td>
                  <button className="btn-small">加载</button>
                  <button className="btn-small">预览</button>
                  <button className="btn-small danger">删除</button>
                </td>
              </tr>
              <tr>
                <td>仓库 B</td>
                <td>03-28</td>
                <td>120×80m</td>
                <td><span className="status-dot success"></span> 可用</td>
                <td>
                  <button className="btn-small">加载</button>
                  <button className="btn-small">预览</button>
                  <button className="btn-small danger">删除</button>
                </td>
              </tr>
              <tr>
                <td>走廊 C</td>
                <td>03-15</td>
                <td>80×12m</td>
                <td><span className="status-dot warning"></span> 陈旧</td>
                <td>
                  <button className="btn-small">加载</button>
                  <button className="btn-small">预览</button>
                  <button className="btn-small danger">删除</button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className="map-preview-section">
          <h3>选中地图预览:</h3>
          <div className="map-thumbnail">
            <div className="thumbnail-placeholder">
              地图缩略图 (灰度占据栅格)
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="map-manage-page">
      <div className="page-header">
        <div className="header-left">
          <button className="btn-icon" onClick={() => setSubPage('list')}>
            <LeftOutlined />
          </button>
          <h2>新建地图</h2>
        </div>
        <div className="header-right">
          <button className="btn-primary"><SaveOutlined /> 保存地图</button>
          <button className="btn-secondary"><ReloadOutlined /> 重置</button>
        </div>
      </div>

      <div className="map-building-area">
        <div className="placeholder-lidar">
          <div className="lidar-point-cloud">
            {/* 模拟点云效果 */}
            {Array(200).fill(0).map((_, i) => (
              <div 
                key={i} 
                className="point"
                style={{
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                  opacity: Math.random() * 0.5 + 0.3
                }}
              />
            ))}
          </div>
          <p>LiDAR 点云实时渲染区域</p>
        </div>
      </div>

      <div className="building-controls">
        <div className="control-buttons">
          <button className="control-btn">⏸️ 开始建图</button>
          <button className="control-btn">⏸️ 暂停</button>
          <button className="control-btn">💾 保存</button>
          <button className="control-btn">🔄 重置</button>
          <button className="control-btn">📐 标定工具</button>
        </div>
        <div className="building-progress">
          <span>进度：████████░░ 80%</span>
          <span>当前面积：125m²</span>
          <span>回环检测：<span className="text-success">正常</span></span>
        </div>
      </div>

      <div className="right-panel-overlay">
        <div className="panel-header">建图参数配置</div>
        <div className="panel-content">
          <div className="param-item">
            <label>分辨率 (m/pixel)</label>
            <select defaultValue="0.05">
              <option value="0.02">0.02</option>
              <option value="0.05">0.05</option>
              <option value="0.1">0.1</option>
            </select>
          </div>
          <div className="param-item">
            <label>障碍物膨胀半径</label>
            <input type="range" min="0.1" max="1.0" step="0.1" defaultValue="0.3" />
            <span>0.3m</span>
          </div>
          <div className="param-item">
            <label>SLAM 算法</label>
            <select defaultValue="slam_toolbox">
              <option value="slam_toolbox">slam_toolbox</option>
              <option value="gmapping">gmapping</option>
              <option value="cartographer">cartographer</option>
            </select>
          </div>
          <div className="param-divider"></div>
          <div className="param-item">
            <label>传感器状态</label>
            <div className="sensor-status">
              <div><span className="status-dot success"></span> LiDAR: 正常</div>
              <div><span className="status-dot success"></span> IMU: 正常</div>
              <div><span className="status-dot success"></span> 相机：正常</div>
            </div>
          </div>
          <div className="param-item">
            <label>建图质量指标</label>
            <div className="quality-metrics">
              <div>一致性：98%</div>
              <div>重定位：稳定</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default MapManagePage;
