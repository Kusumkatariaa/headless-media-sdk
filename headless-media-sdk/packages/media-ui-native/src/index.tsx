import React from 'react';
export function MediaNativeGrid<T>({items,renderItem}:{items:T[];renderItem:(item:T,index:number)=>React.ReactNode}){return <>{items.map((x,i)=><React.Fragment key={i}>{renderItem(x,i)}</React.Fragment>)}</>}
export function MediaNativeLightbox({visible,onClose,children}:{visible:boolean;onClose:()=>void;children:React.ReactNode}){return visible?<>{children}</>:null}
export function MediaNativeReelSwiper<T>({items,renderItem}:{items:T[];renderItem:(item:T,index:number)=>React.ReactNode}){return <>{items.map((x,i)=><React.Fragment key={i}>{renderItem(x,i)}</React.Fragment>)}</>}
