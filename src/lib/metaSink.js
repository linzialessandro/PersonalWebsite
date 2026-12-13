import { createContext } from "react";

/** The build-time prerender provides an object here; PageMeta writes its title and description into it. */
export const MetaSinkContext = createContext(null);
