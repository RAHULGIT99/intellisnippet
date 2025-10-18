import React, { useEffect } from 'react';
import useStore from '../store/useStore';
import { getProfiles, getEvents } from '../services/api';
import ProfileManagement from '../components/ProfileManagement';
import EventManagement from '../components/EventManagement';
import './Dashboard.css';

const Dashboard = () => {
    const {
        profiles,
        events,
        currentProfile,
        setProfiles,
        setEvents,
        setCurrentProfile,
        profilesLoaded,
        eventsLoaded,
        setProfilesLoaded,
        setEventsLoaded,
    } = useStore();

    const profileList = Array.isArray(profiles) ? profiles : [];
    const eventList = Array.isArray(events) ? events : [];

    useEffect(() => {
        const shouldFetchProfiles = !profilesLoaded;
        const shouldFetchEvents = !eventsLoaded;

        if (!shouldFetchProfiles && !shouldFetchEvents) {
            return;
        }

        const loadInitialData = async () => {
            try {
                const [loadedProfiles, loadedEvents] = await Promise.all([
                    shouldFetchProfiles ? getProfiles() : Promise.resolve([]),
                    shouldFetchEvents ? getEvents() : Promise.resolve([]),
                ]);

                if (shouldFetchProfiles) {
                    setProfiles(Array.isArray(loadedProfiles) ? loadedProfiles : []);
                    setProfilesLoaded(true);
                }

                if (shouldFetchEvents) {
                    setEvents(Array.isArray(loadedEvents) ? loadedEvents : []);
                    setEventsLoaded(true);
                }
            } catch (error) {
                console.error('Failed to load initial dashboard data', error);
            }
        };

        loadInitialData();
    }, [profilesLoaded, eventsLoaded, setProfiles, setEvents, setProfilesLoaded, setEventsLoaded]);

    useEffect(() => {
        const currentProfiles = Array.isArray(profiles) ? profiles : [];
        if (!currentProfile && currentProfiles.length > 0) {
            setCurrentProfile(currentProfiles[0]);
        }
    }, [profiles, currentProfile, setCurrentProfile]);

    const handleProfileChange = (event) => {
        const profileId = event.target.value;
        const selectedProfile = profileList.find((profile) => profile._id === profileId) || null;
        setCurrentProfile(selectedProfile);
    };

    return (
        <div className="dashboard">
            <section className="dashboard-hero">
                <div className="dashboard-copy">
                    <h1>Event Command Center</h1>
                    <p>
                        Plan collaborative schedules, translate timelines across timezones, and monitor change
                        history from one reliable console.
                    </p>
                </div>
                <div className="dashboard-actions">
                    <label htmlFor="profileView">View timeline as</label>
                    <select
                        id="profileView"
                        value={currentProfile?._id || ''}
                        onChange={handleProfileChange}
                        disabled={profileList.length === 0}
                    >
                        <option value="">Shared team view</option>
                        {profileList.map((profile) => (
                            <option key={profile._id} value={profile._id}>
                                {profile.name}
                            </option>
                        ))}
                    </select>
                    {profileList.length === 0 && (
                        <p className="dashboard-hint">Create a profile to personalise timezone views.</p>
                    )}
                </div>
            </section>

            <section className="dashboard-panels">
                <div className="panel">
                    <ProfileManagement />
                </div>
                <div className="panel">
                    <EventManagement />
                </div>
            </section>
        </div>
    );
};

export default Dashboard;
