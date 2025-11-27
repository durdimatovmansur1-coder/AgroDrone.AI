import 'react';

export interface ComponentItem {
  name: string;
  description: string;
  price: number;
  icon: string;
}

export interface StatData {
  name: string;
  value: number;
  fullMark: number;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}

declare module 'react' {
  namespace JSX {
    interface IntrinsicElements {
      group: any;
      mesh: any;
      boxGeometry: any;
      meshStandardMaterial: any;
      cylinderGeometry: any;
      sphereGeometry: any;
      coneGeometry: any;
      planeGeometry: any;
      circleGeometry: any;
      ringGeometry: any;
      meshBasicMaterial: any;
      meshPhysicalMaterial: any;
      ambientLight: any;
      spotLight: any;
      pointLight: any;
    }
  }
}

declare global {
  namespace JSX {
    interface IntrinsicElements {
      group: any;
      mesh: any;
      boxGeometry: any;
      meshStandardMaterial: any;
      cylinderGeometry: any;
      sphereGeometry: any;
      coneGeometry: any;
      planeGeometry: any;
      circleGeometry: any;
      ringGeometry: any;
      meshBasicMaterial: any;
      meshPhysicalMaterial: any;
      ambientLight: any;
      spotLight: any;
      pointLight: any;
    }
  }
}