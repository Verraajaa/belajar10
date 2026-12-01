function Sidebar() {
    return(
        <aside className="sidebar">
            <div className="sidebar-judul">
                <h2>DataNest</h2>
            </div>

            <nav className="sidebar-menu">
                <a href="#" className="menu-item active">Users</a>
                <a href="#" className="menu-item">About</a>
            </nav>
        </aside>
    );
}

export default Sidebar;