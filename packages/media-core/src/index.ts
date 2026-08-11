export type MediaType = 'photo' | 'video';
export interface PhotoSource { original:string; large2x?:string; large?:string; medium?:string; small?:string; portrait?:string; landscape?:string; tiny?:string; }
export interface Photo { id:number; width:number; height:number; url:string; photographer:string; photographer_url:string; avg_color?:string; src:PhotoSource; alt:string; type:'photo'; }
export interface VideoFile { id:number; quality:string; file_type:string; width:number; height:number; fps?:number; link:string; }
export interface VideoPicture { id:number; picture:string; nr:number; }
export interface Video { id:number; width:number; height:number; url:string; image:string; full_res?:string; duration:number; user:{id:number; name:string; url:string}; video_files:VideoFile[]; video_pictures:VideoPicture[]; type:'video'; }
export type MediaItem = Photo | Video;
export interface Paginated<T> { page:number; per_page:number; total_results:number; next_page?:string; prev_page?:string; photos?:Photo[]; videos?:Video[]; }
export interface SearchOptions { query:string; page?:number; perPage?:number; type?:MediaType; }
export type ActivityEvent = {type:'view'|'download'; itemId:number; mediaType:MediaType; timestamp:number};

type Listener = (event:ActivityEvent)=>void;
export class MediaEmitter { private listeners = new Set<Listener>(); subscribe(fn:Listener){this.listeners.add(fn);return()=>this.listeners.delete(fn)} emit(event:ActivityEvent){this.listeners.forEach(fn=>fn(event));} }

export interface MediaClientOptions { apiKey:string; baseUrl?:string; cacheTtlMs?:number; }
export class MediaError extends Error { constructor(message:string, public status?:number){super(message);this.name='MediaError'} }

export class MediaClient {
  private apiKey:string; private baseUrl:string; private cacheTtl:number; private cache=new Map<string,{expires:number;data:unknown}>(); private inflight=new Map<string,Promise<unknown>>();
  readonly events = new MediaEmitter();
  constructor(options:MediaClientOptions){ if(!options.apiKey) throw new Error('Pexels API key is required'); this.apiKey=options.apiKey; this.baseUrl=options.baseUrl??'https://api.pexels.com/v1'; this.cacheTtl=options.cacheTtlMs??30000; console.info('[media-core] ready'); }
  private async request<T>(path:string):Promise<T>{ const cached=this.cache.get(path); if(cached&&cached.expires>Date.now()) return cached.data as T; const existing=this.inflight.get(path); if(existing) return existing as Promise<T>; const promise=fetch(`${this.baseUrl}${path}`,{headers:{Authorization:this.apiKey}}).then(async r=>{if(!r.ok) throw new MediaError(`Pexels request failed (${r.status})`,r.status); const data=await r.json() as T; this.cache.set(path,{expires:Date.now()+this.cacheTtl,data}); return data;}).finally(()=>this.inflight.delete(path)); this.inflight.set(path,promise); return promise; }
  search(options:SearchOptions){const page=options.page??1, per=options.perPage??24; const q=encodeURIComponent(options.query.trim()); if(options.type==='video') return this.request<Paginated<Video>>(`/videos/search?query=${q}&page=${page}&per_page=${per}`); return this.request<Paginated<Photo>>(`/search?query=${q}&page=${page}&per_page=${per}`);}
  curated(page=1,perPage=24){return this.request<Paginated<Photo>>(`/curated?page=${page}&per_page=${perPage}`)}
  videoSearch(query:string,page=1,perPage=12){return this.request<Paginated<Video>>(`/videos/search?query=${encodeURIComponent(query)}&page=${page}&per_page=${perPage}`)}
  getPhoto(id:number){return this.request<Photo>(`/photos/${id}`)}
  getVideo(id:number){return this.request<Video>(`/videos/videos/${id}`)}
  trackView(item:MediaItem){this.events.emit({type:'view',itemId:item.id,mediaType:item.type,timestamp:Date.now()});}
  trackDownload(item:MediaItem){this.events.emit({type:'download',itemId:item.id,mediaType:item.type,timestamp:Date.now()});}
}
export function createMediaClient(options:MediaClientOptions){return new MediaClient(options)}
