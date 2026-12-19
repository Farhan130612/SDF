declare module "@svg-maps/india" {
  export type IndiaMapLocation = {
    name: string;
    id: string;
    path: string;
  };
  export type IndiaMapData = {
    label: string;
    viewBox: string;
    locations: IndiaMapLocation[];
  };
  const india: IndiaMapData;
  export default india;
}
