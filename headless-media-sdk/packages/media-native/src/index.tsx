import React,{createContext,useContext,useMemo,useEffect} from 'react';
import {MediaClient,MediaClientOptions,createMediaClient} from '@headless/media-core';
const Ctx=createContext<MediaClient|null>(null);
export function MediaNativeProvider({config,children}:{config:MediaClientOptions;children:React.ReactNode}){const client=useMemo(()=>createMediaClient(config),[config.apiKey]); useEffect(()=>client.events.subscribe(e=>console.log('[media-native event]',e)),[client]); return <Ctx.Provider value={client}>{children}</Ctx.Provider>}
export function useMediaNativeClient(){const c=useContext(Ctx);if(!c)throw new Error('useMediaNativeClient must be used inside MediaNativeProvider');return c}
export function useNativeMediaSearch(query:string,page=1){const client=useMediaNativeClient(); return client.search({query,page});}
