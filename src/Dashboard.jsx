
import React from "react";
import "./Dashboard.css";

function Dashboard({ email, onLogout }) {
    return (
        <div className="dashboard-container">

            <aside className="sidebar">
                <h2>Login<span>Hub.</span></h2>

                <nav>
                    <a href="#overview">Overview</a>
                    <a href="#profile">My Profile</a>
                    <a href="#security">Security</a>
                    <a href="#activity">Recent Activity</a>
                    <a href="#settings">Settings</a>
                </nav>

                <button onClick={onLogout}>Logout</button>
            </aside>

            <main className="dashboard-main">

                <header className="dashboard-header">
                    <h2>Dashboard</h2>
                    <p>Welcome back!</p>
                </header>

                <section id="overview">
                    <h1>Hello, Admin! 👋</h1>
                    <p>Welcome to your LoginHub dashboard.</p>

                    <div className="dashboard-cards">
                        <div className="dashboard-card">
                            <h3>Account Status</h3>
                            <h2>Active</h2>
                        </div>

                        <div className="dashboard-card">
                            <h3>Account Type</h3>
                            <h2>Admin</h2>
                        </div>

                        <div className="dashboard-card">
                            <h3>Security</h3>
                            <h2>Protected</h2>
                        </div>
                    </div>
                </section>

                <section id="profile" className="info-section">
                    <h2>My Profile</h2>
                    <p>Email: {email}</p>
                    <p>Role: Administrator</p>
                </section>

                <section id="security" className="info-section">
                    <h2>Security</h2>
                    <p>Your account is protected by LoginHub.</p>
                </section>

                <section id="activity" className="info-section">
                    <h2>Recent Activity</h2>
                    <p>Last activity: Login successful.</p>
                </section>

                <section id="settings" className="info-section">
                    <h2>Settings</h2>
                    <p>Account settings and preferences.</p>
                </section>

            </main>
        </div>
    );
}

export default Dashboard;
