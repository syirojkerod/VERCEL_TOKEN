const express = require('express');
const router = express.Router();

// Import models
const SchoolProfile = require('../models/schoolProfile');
const History = require('../models/history');
const VisionMission = require('../models/visionMission');
const Facility = require('../models/facility');
const Staff = require('../models/staff');
const Achievement = require('../models/achievement');
const Extracurricular = require('../models/extracurricular');
const NewsEntry = require('../models/newsEntry');
const ContactForm = require('../models/contactForm');
const UserProfile = require('../models/userProfile');
const RegistrationForm = require('../models/registrationForm');

// In-memory storage
let userProfiles = {};
let staffList = [];
let achievements = [];
let extracurriculars = [];
let newsEntries = [];
let contactForms = [];
let facilities = [];
let registrationForms = [];

// Core data
let schoolProfile = new SchoolProfile(
  'SMP Muhammadiyah 1 Kebumen',
  '20327806',
  'Jalan Kapten Pierre Tendean No. 48, Kebumen, Jawa Tengah',
  'info_smpmu1kbm@ymail.com',
  '(0287) 381052',
  'https://www.instagram.com/smpmuh1kebumen/?hl=id',
  '',
  'https://www.youtube.com/channel/UC0JlvMJ8abWT45R0Aipb1KA'
);
let history = new History('');
let visionMission = new VisionMission('', []);

// Routes
router.get('/schoolProfile', (req, res) => res.json(schoolProfile));
router.put('/schoolProfile', (req, res) => {
  schoolProfile = new SchoolProfile(...Object.values(req.body));
  res.json(schoolProfile);
});

router.get('/history', (req, res) => res.json(history));
router.put('/history', (req, res) => {
  history = new History(req.body.content);
  res.json(history);
});

router.get('/visionMission', (req, res) => res.json(visionMission));
router.put('/visionMission', (req, res) => {
  visionMission = new VisionMission(req.body.vision, req.body.missions);
  res.json(visionMission);
});

router.get('/staff', (req, res) => res.json(staffList.sort(Staff.compare)));
router.post('/staff', (req, res) => {
  const staff = new Staff(req.body.id, req.body.name, req.body.position, req.body.photo);
  staffList.push(staff);
  res.json(staff);
});

router.get('/achievements', (req, res) => res.json(achievements.sort(Achievement.compare)));
router.post('/achievements', (req, res) => {
  const achievement = new Achievement(req.body.id, req.body.competitionName, req.body.ranking, req.body.year, req.body.photo);
  achievements.push(achievement);
  res.json(achievement);
});

router.get('/extracurriculars', (req, res) => res.json(extracurriculars.sort(Extracurricular.compare)));
router.post('/extracurriculars', (req, res) => {
  const extracurricular = new Extracurricular(req.body.id, req.body.name, req.body.description, req.body.photo);
  extracurriculars.push(extracurricular);
  res.json(extracurricular);
});

router.get('/news', (req, res) => res.json(newsEntries.sort(NewsEntry.compare)));
router.post('/news', (req, res) => {
  const news = new NewsEntry(req.body.id, req.body.title, req.body.content, Date.now());
  newsEntries.push(news);
  res.json(news);
});

router.post('/contact', (req, res) => {
  const form = new ContactForm(req.body.name, req.body.email, req.body.message, Date.now());
  contactForms.push(form);
  res.json(form);
});

router.get('/facilities', (req, res) => res.json(facilities));
router.post('/facilities', (req, res) => {
  const facility = new Facility(req.body.id, req.body.name, req.body.description, req.body.photo);
  facilities.push(facility);
  res.json(facility);
});

router.post('/registration', (req, res) => {
  const form = new RegistrationForm(req.body.name, req.body.address, req.body.parentName, req.body.parentPhone, Date.now());
  registrationForms.push(form);
  res.json(form);
});

router.get('/userProfile/:id', (req, res) => res.json(userProfiles[req.params.id]));
router.put('/userProfile/:id', (req, res) => {
  userProfiles[req.params.id] = new UserProfile(req.body.name, req.body.email);
  res.json(userProfiles[req.params.id]);
});

module.exports = router;