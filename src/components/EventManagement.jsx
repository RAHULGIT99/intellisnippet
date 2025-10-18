import React, { useMemo, useState } from 'react';
import useStore from '../store/useStore';
import { createEvent, getEvents } from '../services/api';
import { formatInTZ } from '../utils/timezone';
import EventUpdateLogs from './EventUpdateLogs';
import './EventManagement.css';

const EventForm = ({ profiles, onCreated }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [selectedProfiles, setSelectedProfiles] = useState([]);
  const [timezone, setTimezone] = useState('UTC');
  const [start, setStart] = useState('');
  const [end, setEnd] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleProfileSelection = (event) => {
    const values = Array.from(event.target.selectedOptions, (option) => option.value);
    setSelectedProfiles(values);
  };

  const resetForm = () => {
    setTitle('');
    setDescription('');
    setSelectedProfiles([]);
    setTimezone('UTC');
    setStart('');
    setEnd('');
  };

  const handleCreate = async (event) => {
    event.preventDefault();
    
    console.log('Form submitted with:', { title, start, end, timezone, selectedProfiles });

    if (selectedProfiles.length === 0) {
      alert('Select at least one profile to notify.');
      return;
    }

    if (!start || !end) {
      alert('Start and end date/time are required.');
      return;
    }

    if (new Date(start) >= new Date(end)) {
      alert('The end time needs to be after the start time.');
      return;
    }

    setSubmitting(true);

    try {
      const payload = {
        profiles: selectedProfiles,
        timezone,
        startDateTime: start,
        endDateTime: end,
        title,
        description,
      };
      console.log('Calling API with payload:', payload);
      const created = await createEvent(payload);
      console.log('Event created:', created);
      onCreated(created);
      resetForm();
    } catch (error) {
      console.error('Error creating event:', error);
      alert(error?.message || 'Failed to create event.');
    } finally {
      setSubmitting(false);
    }
  };

  const disableSubmit =
    false;

  return (
    <form className="event-form" onSubmit={handleCreate}>
      <div className="event-form-header">
        <div>
          <h3>Schedule a new event</h3>
          <p>Capture the essentials and EventPilot will align each participant to their timezone.</p>
        </div>
        <button type="submit" className="btn btn-primary" disabled={disableSubmit}>
          {submitting ? 'Saving…' : 'Create event'}
        </button>
      </div>

      <div className="event-form-grid">
        <div className="event-field">
          <label htmlFor="eventTitle">Title</label>
          <input
            id="eventTitle"
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Sprint planning, design review, release prep…"
          />
        </div>

        <div className="event-field event-field--wide">
          <label htmlFor="eventDescription">Description</label>
          <textarea
            id="eventDescription"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Optional context, agenda, or links for the team."
            rows={3}
          />
        </div>

        <div className="event-field">
          <label htmlFor="eventProfiles">Invite profiles</label>
          <select
            id="eventProfiles"
            multiple
            value={selectedProfiles}
            onChange={handleProfileSelection}
            disabled={profiles.length === 0}
          >
            {profiles.map((profile) => (
              <option key={profile._id} value={profile._id}>
                {profile.name} ({profile.timezone})
              </option>
            ))}
          </select>
          {profiles.length === 0 && <p className="form-hint">Create a profile before scheduling an event.</p>}
        </div>

        <div className="event-field">
          <label htmlFor="eventTimezone">Event timezone</label>
          <input
            id="eventTimezone"
            type="text"
            value={timezone}
            onChange={(e) => setTimezone(e.target.value)}
            placeholder="e.g. America/New_York"
          />
        </div>

        <div className="event-field">
          <label htmlFor="eventStart">Starts</label>
          <input
            id="eventStart"
            type="datetime-local"
            value={start}
            onChange={(e) => setStart(e.target.value)}
          />
        </div>

        <div className="event-field">
          <label htmlFor="eventEnd">Ends</label>
          <input
            id="eventEnd"
            type="datetime-local"
            value={end}
            onChange={(e) => setEnd(e.target.value)}
          />
        </div>
      </div>
    </form>
  );
};

const EventList = ({ events, viewAs, profiles }) => {
  const [openLogsFor, setOpenLogsFor] = useState(null);

  const sortedEvents = useMemo(() => {
    if (!Array.isArray(events) || events.length === 0) {
      return [];
    }

    return [...events].sort((a, b) => {
      const startA = new Date(a.startDateTime || 0).getTime();
      const startB = new Date(b.startDateTime || 0).getTime();
      return startA - startB;
    });
  }, [events]);

  const profileMap = useMemo(() => {
    if (!Array.isArray(profiles) || profiles.length === 0) {
      return {};
    }

    const map = {};
    profiles.forEach((profile) => {
      map[profile._id] = profile;
    });
    return map;
  }, [profiles]);

  if (sortedEvents.length === 0) {
    return <p className="empty-state">No events scheduled yet. Create your first timeline above.</p>;
  }

  const describeParticipants = (event) => {
    if (!Array.isArray(event.profiles) || event.profiles.length === 0) {
      return [];
    }

    return event.profiles
      .map((participant) => {
        if (typeof participant === 'string') {
          return profileMap[participant]?.name || null;
        }

        if (participant && typeof participant === 'object') {
          return (
            participant.name ||
            participant.displayName ||
            profileMap[participant._id || participant.id]?.name ||
            null
          );
        }

        return null;
      })
      .filter(Boolean);
  };

  return (
    <div className="event-list">
      {sortedEvents.map((event) => {
        const timelineTz = viewAs?.timezone || event.timezone;
        const viewerLabel = viewAs ? `${viewAs.name} • ${viewAs.timezone}` : `Event timezone • ${event.timezone}`;
        const participantNames = describeParticipants(event);
        const isOpen = openLogsFor === event._id;

        return (
          <article key={event._id} className="event-card">
            <header className="event-card-header">
              <div>
                <h3>{event.title || 'Untitled event'}</h3>
                {event.description && <p>{event.description}</p>}
              </div>
              <span className="event-timezone">{viewerLabel}</span>
            </header>

            <div className="event-timeline">
              <div>
                <span className="label">Starts</span>
                <span>{formatInTZ(event.startDateTime, timelineTz)}</span>
              </div>
              <div>
                <span className="label">Ends</span>
                <span>{formatInTZ(event.endDateTime, timelineTz)}</span>
              </div>
            </div>

            {participantNames.length > 0 && (
              <div className="event-participants">
                <span className="label">Participants</span>
                <div className="chip-row">
                  {participantNames.map((name) => (
                    <span key={`${event._id}-${name}`} className="chip">
                      {name}
                    </span>
                  ))}
                </div>
              </div>
            )}

            <footer className="event-card-footer">
              <button
                type="button"
                className="event-log-toggle"
                onClick={() => setOpenLogsFor(isOpen ? null : event._id)}
              >
                {isOpen ? 'Hide change log' : 'View change log'}
              </button>
            </footer>

            {isOpen && <EventUpdateLogs eventId={event._id} profileId={viewAs?._id} />}
          </article>
        );
      })}
    </div>
  );
};

const EventManagement = () => {
  const { profiles, events, setEvents, currentProfile, setEventsLoaded } = useStore();
  const profileList = Array.isArray(profiles) ? profiles : [];
  const eventList = Array.isArray(events) ? events : [];

  const handleEventCreated = async (createdEvent) => {
    if (!createdEvent) {
      return;
    }

    setEvents((existing) => {
      const list = Array.isArray(existing) ? existing : [];
      return [createdEvent, ...list.filter((event) => event._id !== createdEvent._id)];
    });
    setEventsLoaded(true);

    try {
      const refreshed = await getEvents();
      setEvents(Array.isArray(refreshed) ? refreshed : []);
      setEventsLoaded(true);
    } catch (error) {
      console.warn('Event created but refresh failed, showing optimistic result.', error);
    }
  };

  return (
    <div className="event-management">
      <header className="section-heading">
        <div>
          <h2>Event timelines</h2>
          <p>Keep your team aligned with timezone-aware schedules and a trustworthy audit trail.</p>
        </div>
      </header>
      <EventForm profiles={profileList} onCreated={handleEventCreated} />
      <EventList events={eventList} viewAs={currentProfile} profiles={profileList} />
    </div>
  );
};

export default EventManagement;
