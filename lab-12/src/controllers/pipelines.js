const countWhen = condition => ({ $sum: { $cond: [condition, 1, 0] } });

export const summaryPipeline = [
  {
    $group: {
      _id: null,
      total: { $sum: 1 },
      active: countWhen({ $eq: ['$status', 'active'] }),
      inactive: countWhen({ $eq: ['$status', 'inactive'] }),
      lowBattery: countWhen({ $lt: ['$batteryLevel', 20] }),
      avgBattery: { $avg: '$batteryLevel' },
      avgNoise: { $avg: '$noiseLevel' },
      maxNoise: { $max: '$noiseLevel' }
    }
  },
  { $project: { _id: 0 } }
];

export const byLocationPipeline = [
  {
    $group: {
      _id: '$location',
      total: { $sum: 1 },
      avgBattery: { $avg: '$batteryLevel' },
      avgNoise: { $avg: '$noiseLevel' },
      minNoise: { $min: '$noiseLevel' },
      maxNoise: { $max: '$noiseLevel' }
    }
  },
  {
    $project: {
      _id: 0,
      location: '$_id',
      total: 1,
      avgBattery: 1,
      avgNoise: 1,
      minNoise: 1,
      maxNoise: 1
    }
  },
  { $sort: { location: 1 } }
];

export const byStatusPipeline = [
  { $group: { _id: '$status', total: { $sum: 1 } } },
  { $project: { _id: 0, status: '$_id', total: 1 } },
  { $sort: { status: 1 } }
];

export const lowBatteryPipeline = [
  { $match: { batteryLevel: { $lt: 20 } } },
  { $sort: { batteryLevel: 1, _id: 1 } },
  { $set: { isCritical: true } },
  { $project: { name: 1, location: 1, batteryLevel: 1, isCritical: 1 } }
];

export const topNoisePipeline = limit => [
  { $sort: { noiseLevel: -1, _id: 1 } },
  { $limit: limit },
  { $project: { name: 1, location: 1, noiseLevel: 1 } }
];

export const searchPipeline = ({ filter, sort, skip, limit }) => [
  { $match: filter },
  { $sort: sort },
  {
    $facet: {
      data: [{ $skip: skip }, { $limit: limit }],
      metadata: [{ $count: 'total' }]
    }
  }
];
