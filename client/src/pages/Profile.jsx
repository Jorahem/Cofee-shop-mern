import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { User, Mail, Lock, LogOut, ShieldCheck, Camera, Save } from 'lucide-react';
import { authService } from '../services/authService';
import './Profile.css';

const Profile = () => {
    const { user, logout } = useAuth();
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState({ type: '', text: '' });

    const [profileData, setProfileData] = useState({
        name: user?.name || '',
        email: user?.email || '',
    });

    const [passwordData, setPasswordData] = useState({
        currentPassword: '',
        newPassword: '',
        confirmPassword: '',
    });

    useEffect(() => {
        if (user) {
            setProfileData({
                name: user.name,
                email: user.email,
            });
        }
    }, [user]);

    const handleProfileChange = (e) => {
        setProfileData({ ...profileData, [e.target.name]: e.target.value });
    };

    const handlePasswordChange = (e) => {
        setPasswordData({ ...passwordData, [e.target.name]: e.target.value });
    };

    const handleUpdateProfile = async (e) => {
        e.preventDefault();
        setLoading(true);
        setMessage({ type: '', text: '' });
        try {
            await authService.updateProfile(profileData);
            setMessage({ type: 'success', text: 'Profile updated successfully!' });
        } catch (error) {
            setMessage({ type: 'error', text: error.response?.data?.message || 'Failed to update profile' });
        } finally {
            setLoading(false);
        }
    };

    const handleUpdatePassword = async (e) => {
        e.preventDefault();
        if (passwordData.newPassword !== passwordData.confirmPassword) {
            return setMessage({ type: 'error', text: 'Passwords do not match' });
        }
        setLoading(true);
        setMessage({ type: '', text: '' });
        try {
            await authService.updatePassword({
                currentPassword: passwordData.currentPassword,
                newPassword: passwordData.newPassword,
            });
            setMessage({ type: 'success', text: 'Password updated successfully!' });
            setPasswordData({ currentPassword: '', newPassword: '', confirmPassword: '' });
        } catch (error) {
            setMessage({ type: 'error', text: error.response?.data?.message || 'Failed to update password' });
        } finally {
            setLoading(false);
        }
    };

    const handleLogout = () => {
        if (window.confirm('Are you sure you want to logout?')) {
            logout();
        }
    };

    return (
        <div className="profile-page">
            <div className="container profile-container">
                <div className="profile-header fade-in">
                    <div className="profile-avatar">
                        <User size={60} color="white" />
                    </div>
                    <div className="profile-info">
                        <h1>{user?.name}</h1>
                        <p>{user?.email}</p>
                        <span className="profile-badge">
                            <ShieldCheck size={14} style={{ marginRight: '5px' }} />
                            {user?.role || 'Customer'}
                        </span>
                    </div>
                </div>

                {message.text && (
                    <div className={`alert alert-${message.type === 'success' ? 'success' : 'danger'} mb-lg`}>
                        {message.text}
                    </div>
                )}

                <div className="profile-grid">
                    {/* User Details Form */}
                    <div className="profile-card slide-up" style={{ animationDelay: '0.1s' }}>
                        <h2>
                            <User size={24} />
                            Edit Profile
                        </h2>
                        <form onSubmit={handleUpdateProfile}>
                            <div className="form-group">
                                <label>Full Name</label>
                                <div style={{ position: 'relative' }}>
                                    <input
                                        type="text"
                                        name="name"
                                        value={profileData.name}
                                        onChange={handleProfileChange}
                                        placeholder="Enter your name"
                                        required
                                    />
                                </div>
                            </div>
                            <div className="form-group">
                                <label>Email Address</label>
                                <input
                                    type="email"
                                    name="email"
                                    value={profileData.email}
                                    onChange={handleProfileChange}
                                    placeholder="Enter your email"
                                    required
                                />
                            </div>
                            <button type="submit" className="save-btn" disabled={loading}>
                                <Save size={18} style={{ marginRight: '8px' }} />
                                {loading ? 'Saving...' : 'Save Changes'}
                            </button>
                        </form>
                    </div>

                    {/* Change Password Form */}
                    <div className="profile-card slide-up" style={{ animationDelay: '0.2s' }}>
                        <h2>
                            <Lock size={24} />
                            Change Password
                        </h2>
                        <form onSubmit={handleUpdatePassword}>
                            <div className="form-group">
                                <label>Current Password</label>
                                <input
                                    type="password"
                                    name="currentPassword"
                                    value={passwordData.currentPassword}
                                    onChange={handlePasswordChange}
                                    placeholder="••••••••"
                                    required
                                />
                            </div>
                            <div className="form-group">
                                <label>New Password</label>
                                <input
                                    type="password"
                                    name="newPassword"
                                    value={passwordData.newPassword}
                                    onChange={handlePasswordChange}
                                    placeholder="••••••••"
                                    required
                                />
                            </div>
                            <div className="form-group">
                                <label>Confirm New Password</label>
                                <input
                                    type="password"
                                    name="confirmPassword"
                                    value={passwordData.confirmPassword}
                                    onChange={handlePasswordChange}
                                    placeholder="••••••••"
                                    required
                                />
                            </div>
                            <button type="submit" className="save-btn" disabled={loading}>
                                <Lock size={18} style={{ marginRight: '8px' }} />
                                {loading ? 'Updating...' : 'Update Password'}
                            </button>
                        </form>
                    </div>

                    {/* Bottom Actions */}
                    <div className="profile-actions slide-up" style={{ animationDelay: '0.3s' }}>
                        <div>
                            <p style={{ fontWeight: '500', color: '#333', marginBottom: '5px' }}>Member since 2025</p>
                            <p style={{ fontSize: '0.85rem', color: '#666' }}>Manage your account settings and security</p>
                        </div>
                        <button onClick={handleLogout} className="logout-btn">
                            <LogOut size={20} />
                            Logout from Account
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Profile;
