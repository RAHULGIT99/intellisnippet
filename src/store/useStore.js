import { create } from 'zustand';

const resolveValue = (valueOrUpdater, currentValue) => (
    typeof valueOrUpdater === 'function' ? valueOrUpdater(currentValue) : valueOrUpdater
);

const useStore = create((set) => ({
    profiles: [],
    events: [],
    currentProfile: null,
    loading: false,
    error: null,
    profilesLoaded: false,
    eventsLoaded: false,
    setProfiles: (value) => set((state) => ({ profiles: resolveValue(value, state.profiles) })),
    setEvents: (value) => set((state) => ({ events: resolveValue(value, state.events) })),
    setCurrentProfile: (value) => set((state) => ({ currentProfile: resolveValue(value, state.currentProfile) })),
    setLoading: (value) => set({ loading: value }),
    setError: (value) => set({ error: value }),
    setProfilesLoaded: (value) => set({ profilesLoaded: value }),
    setEventsLoaded: (value) => set({ eventsLoaded: value }),
}));

export default useStore;
