export const queryKeys = {
  wells: {
    all: ["wells"],
    locations: (organizationName) => ["wells", "locations", organizationName],
    installations: (organizationName, location) => ["wells", "installations", organizationName, location],
    deviceData: (organizationName) => ["devices", organizationName],
  },
  users: {
    byOrganization: (organizationName) => ["users", "organization", organizationName],
  },
};
