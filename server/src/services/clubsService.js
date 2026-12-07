// Business logic for listing/searching clubs.
import { Club } from '../models/Club.js';
import { ACTIVITY_LABELS } from '../utils/activityLabels.js';

// Turn a club doc into the plain JSON the frontend expects.
function toPublic(c) {
  return {
    id: c._id,
    name: c.name,
    activity: c.activity,
    ageMin: c.ageMin,
    ageMax: c.ageMax,
    days: c.days,
    area: c.area,
    description: c.description,
    priceMonthly: c.priceMonthly,
    contact: c.contact,
    startTime: c.startTime,
    endTime: c.endTime,
  };
}

const AGE_RANGES = { '6-9': [6, 9], '10-13': [10, 13], '14-18': [14, 18] };

export async function listClubs(query) {
  const all = await Club.find({}).lean();
  let result = all.map(toPublic);

  // --- text search ---
  if (typeof query.q === 'string') {
    const words = query.q.slice(0, 60).trim().toLowerCase().split(/\s+/).filter(Boolean);
    if (words.length) {
      result = result.filter((c) => {
        const hay = [
          c.name, c.description, ACTIVITY_LABELS[c.activity] || '', c.area,
          c.days.join(' '),
        ].join(' ').toLowerCase();
        return words.every((w) => hay.includes(w));
      });
    }
  }

  // --- activity filter ---
  if (typeof query.activity === 'string' && ACTIVITY_LABELS[query.activity]) {
    result = result.filter((c) => c.activity === query.activity);
  }

  // --- age overlap ---
  if (typeof query.age === 'string' && AGE_RANGES[query.age]) {
    const [gMin, gMax] = AGE_RANGES[query.age];
    result = result.filter((c) => c.ageMin <= gMax && c.ageMax >= gMin);
  }

  // --- day filter ---
  if (typeof query.day === 'string') {
    const d = query.day;
    result = result.filter((c) => c.days.includes(d));
  }

  // --- area exact ---
  if (typeof query.area === 'string' && query.area.trim()) {
    const a = query.area.trim();
    result = result.filter((c) => c.area === a);
  }

  // --- price <= ---
  if (typeof query.price === 'string') {
    const n = Number(query.price);
    if (Number.isFinite(n) && n > 0) {
      result = result.filter((c) => c.priceMonthly <= n);
    }
  }

  // --- sort ---
  if (query.sort === 'price-asc') result = result.slice().sort((a,b)=>a.priceMonthly-b.priceMonthly);
  else if (query.sort === 'price-desc') result = result.slice().sort((a,b)=>b.priceMonthly-a.priceMonthly);
  else if (query.sort === 'name') result = result.slice().sort((a,b)=>a.name.localeCompare(b.name));

  return { count: result.length, clubs: result };
}

export async function getClubsByIds(ids) {
  if (!ids.length) return [];
  const docs = await Club.find({ _id: { $in: ids } }).lean();
  const map = new Map(docs.map((d) => [d._id, d]));
  // preserve order of input ids
  return ids.map((id) => map.get(id)).filter(Boolean).map(toPublic);
}

export async function allClubIdsExist(ids) {
  if (!ids.length) return true;
  const count = await Club.countDocuments({ _id: { $in: ids } });
  // Deduplicate ids before counting, since the spec dedupes.
  const unique = [...new Set(ids)];
  return count === unique.length;
}