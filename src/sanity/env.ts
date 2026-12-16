export const apiVersion = process.env.NEXT_PUBLIC_SANITY_API_VERSION || "2024-01-01";

export const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";

// Empty string instead of throw: lets the site run (and show a "CMS not configured"
// message) before a real Sanity project exists. Studio and dataset requests
// would return nothing useful without a real ID anyway.
export const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "";
