import "./Sidebar.css";

function Sidebar() {
  return (
    <div className="sidebar">

      <div className="logo">
        🤖 <span>Mr.AI</span>
      </div>

      <button className="newChat">
        + New Chat
      </button>

      <div className="section">
        <p className="title">Recent Chats</p>

        <div className="chatItem">💬 Welcome</div>
        <div className="chatItem">🐍 Python Help</div>
        <div className="chatItem">🤖 AI Project</div>
        <div className="chatItem">💻 Web Development</div>
      </div>

      <div className="bottom">

        <div className="menu">
          ⚙️ Settings
        </div>

        <div className="menu">
          ❓ Help
        </div>

      </div>

    </div>
  );
}

export default Sidebar;