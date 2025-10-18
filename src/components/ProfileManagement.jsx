import React, { useEffect, useState } from 'react';
import useStore from '../store/useStore';
import { getProfiles, createProfile, updateProfile } from '../services/api';
import { isValidTZ } from '../utils/timezone';
import './ProfileManagement.css';

const ProfileManagement = () => {
  const { profiles, setProfiles, currentProfile, setCurrentProfile, profilesLoaded, setProfilesLoaded } = useStore();
  const profileList = Array.isArray(profiles) ? profiles : [];
  const [name, setName] = useState('');
  const [timezone, setTimezone] = useState('UTC');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (profilesLoaded) {
      return;
    }

    const loadProfiles = async () => {
      try {
        const data = await getProfiles();
        setProfiles(Array.isArray(data) ? data : []);
        setProfilesLoaded(true);
      } catch (error) {
        console.error('Failed to load profiles', error);
      }
    };

    loadProfiles();
  }, [profilesLoaded, setProfiles, setProfilesLoaded]);

  const handleCreate = async (event) => {
    event.preventDefault();

    if (!name.trim()) {
      alert('Provide a name for the profile.');
      return;
    }

    if (!isValidTZ(timezone)) {
      alert('Enter a valid IANA timezone like "America/New_York".');
      return;
    }

    setSaving(true);

    try {
      const created = await createProfile({ name: name.trim(), timezone });
      setProfiles((existing) => {
        const list = Array.isArray(existing) ? existing : [];
        return [created, ...list];
      });
      setProfilesLoaded(true);
      setName('');
      setTimezone('UTC');
    } catch (error) {
      alert(error?.message || 'Failed to create profile.');
    } finally {
      setSaving(false);
    }
  };

  const handleTimezoneUpdate = async (id, newTimezone) => {
    if (!newTimezone || !isValidTZ(newTimezone)) {
      alert('Enter a valid IANA timezone before leaving the field.');
      return;
    }

    try {
      const updated = await updateProfile(id, { timezone: newTimezone });
      setProfiles((existing) => {
        const list = Array.isArray(existing) ? existing : [];
        return list.map((profile) => (profile._id === id ? updated : profile));
      });
      setProfilesLoaded(true);

      if (currentProfile && currentProfile._id === id) {
        setCurrentProfile(updated);
      }
    } catch (error) {
      alert(error?.message || 'Failed to update timezone.');
    }
  };

  return (
    <div className="profile-management">
      <header className="section-heading">
        <div>
          <h2>Profiles</h2>
          <p>Define whose perspective you are scheduling for and keep their default timezone handy.</p>
        </div>
      </header>

      <form className="profile-form" onSubmit={handleCreate}>
        <div className="profile-field">
          <label htmlFor="profileName">Display name</label>
          <input
            id="profileName"
            type="text"
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="e.g. Product Team, Client Success"
          />
        </div>
        <div className="profile-field">
          <label htmlFor="profileTimezone">Timezone</label>
          <input
            id="profileTimezone"
            type="text"
            value={timezone}
            onChange={(event) => setTimezone(event.target.value)}
            placeholder="America/New_York"
          />
        </div>
        <button type="submit" className="btn btn-primary" disabled={saving}>
          {saving ? 'Adding…' : 'Add profile'}
        </button>
      </form>

      {profileList.length === 0 ? (
        <p className="empty-state">No profiles yet. Add teammates or stakeholders to tailor timezone views.</p>
      ) : (
        <ul className="profile-list">
          {profileList.map((profile) => (
            <li key={profile._id} className="profile-item">
              <div>
                <h3>{profile.name}</h3>
                <span>{profile.timezone}</span>
              </div>
              <div className="profile-actions">
                <button type="button" onClick={() => setCurrentProfile(profile)}>
                  View timeline
                </button>
                <input
                  defaultValue={profile.timezone}
                  onBlur={(event) => handleTimezoneUpdate(profile._id, event.target.value)}
                  aria-label={`Update timezone for ${profile.name}`}
                />
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default ProfileManagement;
