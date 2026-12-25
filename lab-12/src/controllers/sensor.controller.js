import mongoose from 'mongoose';
import Sensor from '../models/sensor.model.js';
import { bad, parseQuery } from './query.js';

const fieldTypes = {
  name: 'string',
  location: 'string',
  district: 'string',
  status: 'string',
  batteryLevel: 'number',
  noiseLevel: 'number',
  isOnline: 'boolean'
};
const requiredFields = ['name', 'location', 'batteryLevel', 'noiseLevel'];

function readBody(req, partial = false) {
  const body = req.body;

  if (!body || typeof body !== 'object' || Array.isArray(body)
    || Object.keys(body).length === 0) {
    throw bad('Invalid body');
  }

  for (const [key, value] of Object.entries(body)) {
    if (!Object.hasOwn(fieldTypes, key) || typeof value !== fieldTypes[key]
      || (typeof value === 'number' && !Number.isFinite(value))) {
      throw bad(`Invalid field: ${key}`);
    }
  }

  if (!partial) {
    for (const key of requiredFields) {
      if (!Object.hasOwn(body, key)) {
        throw bad(`Required: ${key}`);
      }
    }
  }
  return body;
}

function readId(req) {
  if (!mongoose.isObjectIdOrHexString(req.params.id)) {
    throw bad('Invalid ObjectId');
  }
  return req.params.id;
}

function sendFound(doc, res) {
  if (!doc) {
    return res.status(404).json({ error: 'Not found' });
  }
  res.json(doc);
}

export async function list(req, res) {
  const { filter, sort, page, limit, skip } = parseQuery(req.query);

  if (req.query.page === undefined && req.query.limit === undefined) {
    return res.json(await Sensor.find(filter).sort(sort).limit(100));
  }

  const [data, total] = await Promise.all([
    Sensor.find(filter).sort(sort).skip(skip).limit(limit),
    Sensor.countDocuments(filter)
  ]);

  res.json({
    data,
    pagination: { page, limit, total, totalPages: Math.ceil(total / limit) }
  });
}

export async function get(req, res) {
  sendFound(await Sensor.findById(readId(req)), res);
}

export async function create(req, res) {
  const doc = await Sensor.create(readBody(req));
  res.status(201).json(doc);
}

export async function update(req, res) {
  const id = readId(req);
  const body = readBody(req, true);
  const doc = await Sensor.findByIdAndUpdate(id, { $set: body }, {
    returnDocument: 'after',
    runValidators: true
  });
  sendFound(doc, res);
}

export async function remove(req, res) {
  const doc = await Sensor.findByIdAndDelete(readId(req));
  if (!doc) {
    return res.status(404).json({ error: 'Not found' });
  }
  res.status(204).end();
}
