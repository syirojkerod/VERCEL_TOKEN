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
let achievements = [
  new Achievement(
    '1',
    'MUHAMMAD MICHEL SETIAWAN — Kejuaraan Daerah Tapak Suci Putra Muhammadiyah',
    'Meraih Mendali Perunggu',
    2025,
    '/generated/mendali perunggu.jpg'
  ),
  new Achievement(
    '2',
    'MUKHAMMAD RIDHO ARIFIN — Pekan Olahraga Daerah (POPDA) Catur, Tingkat Kabupaten Kebumen',
    'Juara 1',
    2025,
    '/generated/juara1.jpg'
  ),
  new Achievement(
    '3',
    'MUHAMMAD MICHEL SETIAWAN — Pekan Olahraga Daerah (POPDA) Pencak Silat, Tingkat Kabupaten Kebumen',
    'Juara 3',
    2025,
    '/generated/juara3.jpg'
  ),
  new Achievement(
    '4',
    'MUHAMMAD MICHEL SETIAWAN — Tapak Suci National Championship VII, Universitas Muhammadiyah Yogyakarta',
    'Juara 2',
    2025,
    '/generated/juara2.jpg'
  ),
];
let extracurriculars = [];
let newsEntries = [];
let contactForms = [];
let facilities = [];
let registrationForms = [];
const { getPool } = require('../db');
const axios = require('axios');
const fs = require('fs');
const path = require('path');
const DATA_DIR = path.join(__dirname, '..', 'data');
const DATA_FILE = path.join(DATA_DIR, 'registrations.json');

// Helper: forward payload to Google Form action server-side (urlencoded)
const forwardToGoogleForm = async (payload) => {
  const action = process.env.GOOGLE_FORM_ACTION;
  if (!action) return { ok: false, reason: 'no_action' };

  // map env entries (backend env names expected)
  const mapping = {
    name: process.env.GOOGLE_GF_NAME,
    gender: process.env.GOOGLE_GF_GENDER,
    birthPlace: process.env.GOOGLE_GF_BIRTHPLACE,
    birthDate: process.env.GOOGLE_GF_BIRTHDATE,
    address: process.env.GOOGLE_GF_ADDRESS,
    schoolOrigin: process.env.GOOGLE_GF_SCHOOL,
    nis: process.env.GOOGLE_GF_NIS,
    nisn: process.env.GOOGLE_GF_NISN,
    contact: process.env.GOOGLE_GF_CONTACT,
  };

  const params = new URLSearchParams();
  Object.keys(mapping).forEach((k) => {
    const entry = mapping[k];
    if (entry && payload[k] !== undefined && payload[k] !== null) {
      params.append(entry, String(payload[k]));
    }
  });

  try {
    const res = await axios.post(action, params.toString(), { headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, maxRedirects: 0, validateStatus: null });
    // Log useful details for debugging
    console.log('Google Form forward response status:', res.status);
    if (res.data) console.log('Google Form response body length:', typeof res.data === 'string' ? res.data.length : JSON.stringify(res.data).length);
    return { ok: true, status: res.status, headers: res.headers, dataSnippet: typeof res.data === 'string' ? res.data.slice(0, 200) : JSON.stringify(res.data).slice(0, 200) };
  } catch (err) {
    // axios error may include response
    const reason = err.message || String(err);
    const resp = err.response;
    if (resp) {
      console.error('Google Form forward error response status:', resp.status);
      console.error('Google Form forward error response body:', resp.data);
      return { ok: false, reason, status: resp.status, body: resp.data };
    }
    console.error('Google Form forward exception:', reason);
    return { ok: false, reason };
  }
};

// Diagnostic endpoint: test sending a sample payload to configured Google Form action
router.post('/test-google-form', async (req, res) => {
  const sample = req.body && Object.keys(req.body).length ? req.body : {
    name: 'Test User',
    gender: 'L',
    birthPlace: 'Kebumen',
    birthDate: '2008-01-01',
    address: 'Jl. Contoh No.1',
    schoolOrigin: 'SDN 1',
    nis: '000',
    nisn: '111',
    contact: '08123456789',
  };

  try {
    const result = await forwardToGoogleForm(sample);
    return res.json({ forwarded: result });
  } catch (err) {
    console.error('Test google form error:', err);
    return res.status(500).json({ error: String(err) });
  }
});

// ensure data dir exists
if (!fs.existsSync(DATA_DIR)) {
  try { fs.mkdirSync(DATA_DIR); } catch (e) { /* ignore */ }
}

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

router.post('/registration', async (req, res) => {
  const payload = {
    name: req.body.name,
    gender: req.body.gender,
    birthPlace: req.body.birthPlace,
    birthDate: req.body.birthDate,
    address: req.body.address,
    schoolOrigin: req.body.schoolOrigin,
    nis: req.body.nis,
    nisn: req.body.nisn,
    contact: req.body.contact,
    submittedAt: Date.now(),
  };

  const form = new RegistrationForm(payload);

  // Try to forward to Google Form server-side if configured (best-effort)
  if (process.env.GOOGLE_FORM_ACTION) {
    (async () => {
      const result = await forwardToGoogleForm(payload);
      if (!result.ok) console.error('Forward to Google Form failed:', result.reason);
      else console.log('Forwarded registration to Google Form (server-side)');
    })();
  }

  // Try to insert into database if pool available
  const pool = getPool();
  if (pool) {
    try {
      const sql = `INSERT INTO registrations
        (name, gender, birth_place, birth_date, address, school_origin, nis, nisn, contact, submitted_at)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`;
      const params = [
        form.name,
        form.gender,
        form.birthPlace,
        form.birthDate,
        form.address,
        form.schoolOrigin,
        form.nis,
        form.nisn,
        form.contact,
        new Date(form.submittedAt),
      ];
      const [result] = await pool.query(sql, params);
      // attach id if available
      form.id = result.insertId || null;
      res.json({ savedTo: 'db', form });
      // forward to external webhook if configured (non-blocking)
      const webhook = process.env.GOOGLE_WEBHOOK_URL;
      if (webhook) {
        (async () => {
          try {
            await axios.post(webhook, payload, { headers: { 'Content-Type': 'application/json' } });
            console.log('Forwarded registration to webhook');
          } catch (err) {
            console.error('Failed to forward to webhook:', err.message);
          }
        })();
      }
      return;
    } catch (err) {
      console.error('DB insert error:', err.message);
      // fall through to in-memory
    }
  }

  registrationForms.push(form);
  // File persistence disabled — not saving registrations to local JSON file anymore.

  // forward to external webhook if configured (non-blocking)
  const webhook = process.env.GOOGLE_WEBHOOK_URL;
  if (webhook) {
    (async () => {
      try {
        await axios.post(webhook, payload, { headers: { 'Content-Type': 'application/json' } });
        console.log('Forwarded registration to webhook (memory fallback)');
      } catch (err) {
        console.error('Failed to forward to webhook:', err.message);
      }
    })();
  }

  res.json({ savedTo: 'memory', form });
});

// Admin endpoint: list registrations (from DB if available, otherwise from memory)
router.get('/registrations', async (req, res) => {
  const pool = getPool();
  if (pool) {
    try {
      const [rows] = await pool.query('SELECT * FROM registrations ORDER BY id DESC');
      return res.json({ source: 'db', rows });
    } catch (err) {
      console.error('DB select error:', err.message);
      // fall through to memory
    }
  }

  return res.json({ source: 'memory', rows: registrationForms });
});

router.get('/userProfile/:id', (req, res) => res.json(userProfiles[req.params.id]));
router.put('/userProfile/:id', (req, res) => {
  userProfiles[req.params.id] = new UserProfile(req.body.name, req.body.email);
  res.json(userProfiles[req.params.id]);
});

module.exports = router;