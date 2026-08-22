import { createContext } from "react";

// Raw context object. Kept in a separate .js file so the .jsx provider file
// satisfies Fast Refresh rules (component-only exports).
export const SettingsContext = createContext(null);