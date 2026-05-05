function resolveAdminKey(key) {
  try {
    const creds = {
      // New primary credentials
      "admin@123": "superadmin",
      "mod@123": "moderator",
      // Legacy credentials (kept for backward compatibility)
      "admin@12345": "superadmin",
      rpsmaster2026: "superadmin",
      "rpsmod@2026": "moderator",
      "admin@rps1": "moderator"
    };
    return { role: creds[key] ?? null };
  } catch {
    return { role: null };
  }
}
export {
  resolveAdminKey
};
