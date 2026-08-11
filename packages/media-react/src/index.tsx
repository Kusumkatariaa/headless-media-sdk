import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { createMediaClient, MediaClient, MediaClientOptions, MediaItem, SearchOptions } from '@headless/media-core';
const Ctx = createContext<MediaClient | null>(null);
export function MediaProvider({ config, children }: { config: MediaClientOptions; children: React.ReactNode }) {
    const client = useMemo(() => createMediaClient(config), [config.apiKey, config.baseUrl, config.cacheTtlMs]);
    useEffect(() => {
        const unsubscribe = client.events.subscribe((event) => {
            console.log("[media event]", event);
        });

        return () => {
            unsubscribe();
        };
    }, [client]);
    return <Ctx.Provider value={client}>{children}</Ctx.Provider>
}
export function useMediaClient() { const c = useContext(Ctx); if (!c) throw new Error('useMediaClient must be used inside MediaProvider'); return c }
export function useMediaSearch(options: SearchOptions) {
    const client = useMediaClient();
    const [state, setState] = useState<{ data: any; loading: boolean; error: Error | null }>({ data: null, loading: false, error: null }); const key = JSON.stringify(options);
    useEffect(() => { let active = true; setState(s => ({ ...s, loading: true, error: null })); client.search(options).then(data => active && setState({ data, loading: false, error: null })).catch(error => active && setState({ data: null, loading: false, error })); return () => { active = false } }, [client, key]); return state;
}
export function useMediaActivity() {
    const client = useMediaClient();
    return { trackView: (item: MediaItem) => client.trackView(item), trackDownload: (item: MediaItem) => client.trackDownload(item), subscribe: client.events.subscribe.bind(client.events) }
}
