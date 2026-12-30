import { useRef } from 'react';
import { useFullscreen, useSize } from 'ahooks';
import type { XmlShapeDrawer } from '../XmlShape/XmlShapeDrawer';
import type X2JS from 'x2js';

export const useXmlRailMap = () => {
  
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const [, { toggleFullscreen }] = useFullscreen(mapContainerRef);

  const x2jsRef = useRef<X2JS>(null);
  const xmlShapeDrawerRef = useRef<XmlShapeDrawer>(null);
  const mapContainerSize = useSize(mapContainerRef);

  const hammerRef = useRef<HammerManager>(null);
  
  // 返回组件需要的数据和方法
  return {
    mapContainerRef,
    toggleFullscreen,
    xmlShapeDrawerRef,
    x2jsRef,
    mapContainerSize,
    hammerRef,
  };
};