import React, { useEffect, useState } from 'react';
import { getEventLogs } from '../services/api';

const EventUpdateLogs = ({ eventId, profileId }) => {
    const [logs, setLogs] = useState([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (!eventId) {
            return;
        }

        const loadLogs = async () => {
            try {
                setLoading(true);
                const data = await getEventLogs(eventId, profileId);
                setLogs(Array.isArray(data) ? data : []);
            } catch (error) {
                console.error('Failed to load event logs', error);
                setLogs([]);
            } finally {
                setLoading(false);
            }
        };

        loadLogs();
    }, [eventId, profileId]);

    if (loading) {
        return <div className="event-logs">Loading logs…</div>;
    }

    if (!logs || logs.length === 0) {
        return <div className="event-logs">No recorded updates yet.</div>;
    }

    return (
        <div className="event-logs">
            <h4>Update history</h4>
            {logs.map((log) => (
                <div key={log._id} className="event-log-entry">
                    <strong>{log.field}</strong> changed
                    <div>From: {JSON.stringify(log.oldValue)}</div>
                    <div>To: {JSON.stringify(log.newValue)}</div>
                    <span className="timestamp">{log.timestampInProfileTZ || log.timestamp}</span>
                </div>
            ))}
        </div>
    );
};

export default EventUpdateLogs;
