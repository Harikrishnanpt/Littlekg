import React, { useState, useEffect } from 'react';
import { Settings as SettingsIcon, AlertTriangle, Save, Loader2, CheckCircle } from 'lucide-react';
import axios from 'axios';

const AdminSettings = () => {
    const [settings, setSettings] = useState({ maintenance_mode: 'off' });
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [message, setMessage] = useState(null);

    useEffect(() => {
        const fetchSettings = async () => {
            try {
                const response = await axios.get('/api/settings');
                setSettings(response.data.settings);
            } catch (err) {
                console.error('Failed to fetch settings:', err);
            } finally {
                setLoading(false);
            }
        };
        fetchSettings();
    }, []);

    const handleToggleMaintenance = () => {
        setSettings(prev => ({
            ...prev,
            maintenance_mode: prev.maintenance_mode === 'on' ? 'off' : 'on'
        }));
    };

    const handleSave = async () => {
        setSaving(true);
        setMessage(null);
        try {
            await axios.post('/api/settings', { settings }, { withCredentials: true });
            setMessage({ type: 'success', text: 'Settings updated successfully!' });
        } catch (err) {
            setMessage({ type: 'error', text: 'Failed to update settings.' });
        } finally {
            setSaving(false);
        }
    };

    if (loading) return (
        <div className="h-96 flex items-center justify-center">
            <Loader2 className="animate-spin text-primary" size={48} />
        </div>
    );

    return (
        <div className="flex flex-col gap-10 max-w-4xl">
            <div>
                <h1 className="text-5xl font-black font-headline tracking-tighter mb-2">Global Settings</h1>
                <p className="text-on-surface/50 font-medium">Control site-wide states and features.</p>
            </div>

            {message && (
                <div className={`p-6 rounded-[2rem] flex items-center gap-4 font-bold border ${message.type === 'success' ? 'bg-green-50 text-green-600 border-green-100' : 'bg-red-50 text-red-600 border-red-100'}`}>
                    {message.type === 'success' ? <CheckCircle /> : <AlertTriangle />}
                    {message.text}
                </div>
            )}

            <div className="bg-white rounded-[3rem] border border-outline-variant p-10 lg:p-14 shadow-xl space-y-12">
                <div className="flex flex-col md:flex-row items-center justify-between gap-8">
                    <div className="flex-1 space-y-2">
                        <div className="flex items-center gap-3">
                            <h3 className="text-2xl font-black font-headline tracking-tight">Maintenance Mode</h3>
                            <span className={`px-3 py-1 rounded-full text-[10px] font-black tracking-widest uppercase ${settings.maintenance_mode === 'on' ? 'bg-orange-100 text-orange-600' : 'bg-green-100 text-green-600'}`}>
                                {settings.maintenance_mode === 'on' ? 'Active' : 'Inactive'}
                            </span>
                        </div>
                        <p className="text-on-surface/50 font-medium leading-relaxed">
                            When active, normal users will see the "Maintenance" page. Administrators can still bypass this to test the site.
                        </p>
                    </div>
                    
                    <button 
                        onClick={handleToggleMaintenance}
                        className={`relative w-24 h-12 rounded-full transition-all duration-300 p-2 ${settings.maintenance_mode === 'on' ? 'bg-orange-500 shadow-lg shadow-orange-500/30' : 'bg-slate-200 shadow-inner'}`}
                    >
                        <div className={`w-8 h-8 rounded-full bg-white shadow-md transform transition-transform duration-300 ${settings.maintenance_mode === 'on' ? 'translate-x-12' : 'translate-x-0'}`}></div>
                    </button>
                </div>

                <div className="pt-8 border-t border-outline-variant/30">
                    <button 
                        onClick={handleSave}
                        disabled={saving}
                        className="bg-primary text-white px-12 py-5 rounded-2xl font-black shadow-xl shadow-primary/20 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-3 disabled:opacity-50"
                    >
                        {saving ? <Loader2 className="animate-spin" /> : <Save size={20} />}
                        Save Global Changes
                    </button>
                </div>
            </div>

            <div className="p-8 bg-orange-50 rounded-[2.5rem] border border-orange-100 flex items-start gap-6">
                <div className="w-12 h-12 rounded-2xl bg-orange-200 flex items-center justify-center text-orange-700">
                    <AlertTriangle />
                </div>
                <div className="flex-1 space-y-2">
                    <h4 className="font-black text-orange-800">Cuationary Note</h4>
                    <p className="text-orange-700/70 text-sm font-medium leading-relaxed">
                        Toggling maintenance mode affects all users globally except accounts with the **'admin'** role. Always ensure you are ready before going live or taking the site down.
                    </p>
                </div>
            </div>
        </div>
    );
};

export default AdminSettings;
