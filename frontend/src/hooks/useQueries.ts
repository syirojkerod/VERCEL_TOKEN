

export const getSchoolProfile = async () => {
  const res = await fetch("http://localhost:3001/api/schoolProfile");
  return res.json();
};

export const getHistory = async () => {
  const res = await fetch("http://localhost:3001/api/history");
  return res.json();
};

export const getVisionMission = async () => {
  const res = await fetch("http://localhost:3001/api/visionMission");
  return res.json();
};

export const getAllStaff = async () => {
  const res = await fetch("http://localhost:3001/api/staff");
  return res.json();
};

export const getAllAchievements = async () => {
  const res = await fetch("http://localhost:3001/api/achievements");
  return res.json();
};

export const getAllExtracurriculars = async () => {
  const res = await fetch("http://localhost:3001/api/extracurriculars");
  return res.json();
};

export const getAllNewsEntries = async () => {
  const res = await fetch("http://localhost:3001/api/news");
  return res.json();
};

export const getAllFacilities = async () => {
  const res = await fetch("http://localhost:3001/api/facilities");
  return res.json();
};