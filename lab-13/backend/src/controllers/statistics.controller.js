import Sensor from '../models/sensor.model.js';
import { number, parseQuery } from './query.js';
import {
  byLocationPipeline, byStatusPipeline, lowBatteryPipeline,
  searchPipeline, summaryPipeline, topNoisePipeline
} from './pipelines.js';

const emptySummary = {
  total: 0,
  active: 0,
  inactive: 0,
  lowBattery: 0,
  avgBattery: null,
  avgNoise: null,
  maxNoise: null
};

export async function summary(req, res) {
  const [result] = await Sensor.aggregate(summaryPipeline);
  res.json(result ?? emptySummary);
}

export async function byLocation(req, res) {
  res.json(await Sensor.aggregate(byLocationPipeline));
}

export async function byStatus(req, res) {
  res.json(await Sensor.aggregate(byStatusPipeline));
}

export async function lowBattery(req, res) {
  res.json(await Sensor.aggregate(lowBatteryPipeline));
}

export async function topNoise(req, res) {
  const limit = number(req.query.limit ?? '5', 'limit', 1, 100, true);
  res.json(await Sensor.aggregate(topNoisePipeline(limit)));
}

export async function search(req, res) {
  const query = parseQuery(req.query);
  const [result] = await Sensor.aggregate(searchPipeline(query));
  const total = result.metadata[0]?.total ?? 0;

  res.json({
    data: result.data,
    pagination: {
      page: query.page,
      limit: query.limit,
      total,
      totalPages: Math.ceil(total / query.limit)
    }
  });
}
