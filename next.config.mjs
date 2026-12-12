// Set NEXT_PUBLIC_BASE_PATH (for example "/preview") to serve the site under a sub-path.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || undefined;

/** @type {import('next').NextConfig} */
export default { basePath };
