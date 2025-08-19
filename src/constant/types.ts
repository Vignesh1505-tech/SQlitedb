// navigation/types.ts
export type RootStackParamList = {
  MapPicker: { loc: { lat: number; lng: number } | null; setloc: (loc: { lat: number; lng: number }) => void };
  // other screens...
};
