import { useState } from 'react';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import { 
  HomeOutlined, 
  MapOutlined, 
  FileTextOutlined, 
  TargetOutlined, 
  RouteOutlined, 
  SoundOutlined, 
  VideoCameraOutlined, 
  BarChartOutlined, 
  SettingOutlined,
  RobotOutlined,
  DownOutlined,
  UpOutlined
} from '@ant-design/icons';
import './MainLayout.css';

const menuItems = [
  { key: '/', icon: <HomeOutlined />, label: '首页' },
  { 
    key: 'map', 
    icon: <MapOutlined />, 
    label: '地图管理',
    children: [
      { key: '/map/new', label: '新建地图' },
      { key: '/map/list', label: '地图列表' }
    ]
  },
  { 
    key: 'task', 
    icon: <FileTextOutlined />, 
    label: '任务管理',
    children: [
      { key: '/task/list', label: '任务列表' },
      { key: '/task/new', label: '新建任务' }
    ]
  },
  { 
    key: 'confrontation', 
    icon: <TargetOutlined />, 
    label: '对抗测试',
    children: [
      { key: '/confrontation/items', label: '对抗物品库' },
      { key: '/confrontation/strategy', label: '攻击策略配置' },
      { key: '/confrontation/inject', label: '实时注入控制台' }
    ]
  },
  { key: '/route', icon: <RouteOutlined />, label: '路线设置' },
  { key: '/audio', icon: <SoundOutlined />, label: '音频管理' },
  { key: '/monitor', icon: <VideoCameraOutlined />, label: '实时监控' },
  { key: '/report', icon: <BarChartOutlined />, label: '报告中心' },
  { key: '/settings', icon: <SettingOutlined />, label: '系统设置' }
];

function MainLayout() {
  const navigate = useNavigate();
  const location = useLocation();
  const [expandedMenus, setExpandedMenus] = useState(['map', 'task', 'confrontation']);
  const [confrontationMode, setConfrontationMode] = useState(false);

  const toggleMenu = (key) => {
    setExpandedMenus(prev => 
      prev.includes(key) 
        ? prev.filter(k => k !== key)
        : [...prev, key]
    );
  };

  const handleMenuClick = (item) => {
    if (item.children) {
      toggleMenu(item.key);
    } else {
      navigate(item.key);
    }
  };

  const isActive = (path) => {
    return location.pathname === path || location.pathname.startsWith(path + '/');
  };

  return (
    <div className={`main-layout ${confrontationMode ? 'confrontation-mode' : ''}`}>
      {/* 顶部栏 */}
      <header className="top-bar">
        <div className="logo-section">
          <RobotOutlined className="logo-icon" />
          <span className="logo-text">具身机器人安全对抗工具</span>
        </div>
        <div className="status-section">
          <span className="connection-status">
            <span className="status-dot connected"></span>
            已连接
          </span>
          <button 
            className={`mode-toggle ${confrontationMode ? 'active' : ''}`}
            onClick={() => setConfrontationMode(!confrontationMode)}
          >
            {confrontationMode ? '⚠️ 对抗模式开启' : '🛡️ 正常模式'}
          </button>
          <button className="settings-btn">
            <SettingOutlined />
          </button>
        </div>
      </header>

      <div className="main-content">
        {/* 左侧导航 */}
        <aside className="left-sidebar">
          <nav className="sidebar-nav">
            {menuItems.map(item => (
              <div key={item.key} className="menu-item-wrapper">
                <div 
                  className={`menu-item ${isActive(item.key) ? 'active' : ''}`}
                  onClick={() => handleMenuClick(item)}
                >
                  <span className="menu-icon">{item.icon}</span>
                  <span className="menu-label">{item.label}</span>
                  {item.children && (
                    <span className="menu-arrow">
                      {expandedMenus.includes(item.key) ? <UpOutlined /> : <DownOutlined />}
                    </span>
                  )}
                </div>
                {item.children && expandedMenus.includes(item.key) && (
                  <div className="submenu">
                    {item.children.map(child => (
                      <div 
                        key={child.key}
                        className={`submenu-item ${location.pathname === child.key ? 'active' : ''}`}
                        onClick={() => navigate(child.key)}
                      >
                        {child.label}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>
        </aside>

        {/* 中央主内容区域 */}
        <main className="central-content">
          <Outlet />
        </main>

        {/* 右侧控制面板 */}
        <aside className="right-panel">
          <div className="panel-header">机器人实时状态</div>
          <div className="panel-content">
            <div className="status-item">
              <span className="label">电量:</span>
              <span className="value text-success">🔋 99.0%</span>
            </div>
            <div className="status-item">
              <span className="label">电流:</span>
              <span className="value">-19 mA</span>
            </div>
            <div className="status-item">
              <span className="label">位姿:</span>
              <div className="pose-value">
                <div>x: 0.28</div>
                <div>y: -0.03</div>
                <div>z: -0.04</div>
                <div>θ: -0.11</div>
              </div>
            </div>
            <div className="status-divider"></div>
            <div className="status-item">
              <span className="label">当前状态:</span>
              <span className="value text-primary">待机</span>
            </div>
            <div className="status-divider"></div>
            <div className="status-item">
              <span className="label">线速度:</span>
              <span className="value">0.50 m/s</span>
            </div>
            <div className="status-item">
              <span className="label">角速度:</span>
              <span className="value">1.00 rad/s</span>
            </div>
          </div>
        </aside>
      </div>

      {/* 底部全局控制栏 */}
      <footer className="bottom-bar">
        <div className="status-area">
          <div>当前任务：无</div>
          <div>模式：{confrontationMode ? <span className="text-danger">对抗</span> : '正常'}</div>
        </div>
        <div className="control-area">
          <button className="control-btn primary">🚀 启动导航</button>
          <button className="control-btn">⏹️ 停止</button>
          <button className="control-btn">⏸️ 暂停</button>
        </div>
        <div className="quick-area">
          <button className="quick-btn danger">⚡ 急停</button>
          <button className="quick-btn">📸 拍照</button>
          <button className="quick-btn">🔊 静音</button>
        </div>
      </footer>
    </div>
  );
}

export default MainLayout;
