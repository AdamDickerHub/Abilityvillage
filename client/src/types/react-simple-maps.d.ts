declare module "react-simple-maps" {
  import type { ReactNode, CSSProperties, MouseEvent } from "react";

  export interface GeographyType {
    rsmKey: string;
    id: string;
    properties?: Record<string, unknown>;
  }

  export interface GeographiesChildrenArguments {
    geographies: GeographyType[];
  }

  export interface ComposableMapProps {
    projectionConfig?: {
      scale?: number;
      center?: [number, number];
      rotate?: [number, number, number];
    };
    width?: number;
    height?: number;
    style?: CSSProperties;
    children?: ReactNode;
  }

  export interface ZoomableGroupProps {
    zoom?: number;
    minZoom?: number;
    maxZoom?: number;
    center?: [number, number];
    children?: ReactNode;
  }

  export interface GeographiesProps {
    geography: string | object;
    children: (args: GeographiesChildrenArguments) => ReactNode;
  }

  export interface GeographyStyleEntry {
    fill?: string;
    stroke?: string;
    strokeWidth?: number;
    outline?: string;
    cursor?: string;
    transition?: string;
  }

  export interface GeographyProps {
    key?: string;
    geography: GeographyType;
    style?: {
      default?: GeographyStyleEntry;
      hover?: GeographyStyleEntry;
      pressed?: GeographyStyleEntry;
    };
    onMouseEnter?: (event: MouseEvent) => void;
    onMouseMove?: (event: MouseEvent) => void;
    onMouseLeave?: (event: MouseEvent) => void;
    onClick?: (event: MouseEvent) => void;
  }

  export const ComposableMap: (props: ComposableMapProps) => JSX.Element;
  export const ZoomableGroup: (props: ZoomableGroupProps) => JSX.Element;
  export const Geographies: (props: GeographiesProps) => JSX.Element;
  export const Geography: (props: GeographyProps) => JSX.Element;
}
