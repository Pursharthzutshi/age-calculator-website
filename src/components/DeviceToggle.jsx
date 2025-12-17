import './DeviceToggle.css';

const DeviceToggle = ({ selected, onSelect }) => {
    const devices = [
        { id: 'iphone', label: 'iPhone', icon: '📱' },
        { id: 'ipad', label: 'iPad', icon: '📱' },
        { id: 'android', label: 'Android', icon: '🤖' },
    ];

    return (
        <div className="device-toggle-wrapper">
            <div className="toggle-group">
                {devices.map((device) => (
                    <button
                        key={device.id}
                        className={`toggle-btn ${selected === device.id ? 'active' : ''}`}
                        onClick={() => onSelect(device.id)}
                    >
                        <span className="toggle-icon">{device.icon}</span>
                        {device.label}
                    </button>
                ))}
            </div>
        </div>
    );
};

export default DeviceToggle;
