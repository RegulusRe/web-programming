const allowedKeys = [
  'status', 'location', 'minBattery', 'maxBattery', 'minNoise', 'maxNoise',
  'search', 'isOnline', 'sort', 'order', 'page', 'limit'
];
const statuses = ['active', 'inactive', 'maintenance'];
const sortFields = ['name', 'location', 'batteryLevel', 'noiseLevel', 'createdAt'];
const ranges = [
  ['batteryLevel', 'minBattery', 'maxBattery', 100],
  ['noiseLevel', 'minNoise', 'maxNoise', 140]
];

export function bad(message) {
  return Object.assign(new Error(message), { status: 400 });
}

export function number(value, key, min, max, integer = false) {
  if (typeof value !== 'string' || !value.trim()) {
    throw bad(`Invalid parameter: ${key}`);
  }

  const result = Number(value);
  if (!Number.isFinite(result) || result < min || result > max
    || (integer && !Number.isInteger(result))) {
    throw bad(`Invalid parameter: ${key}`);
  }
  return result;
}

export function parseQuery(query) {
  for (const [key, value] of Object.entries(query)) {
    if (!allowedKeys.includes(key) || typeof value !== 'string'
      || !value.trim() || value.length > 100) {
      throw bad(`Invalid parameter: ${key}`);
    }
  }

  const filter = {};

  if (query.status !== undefined) {
    if (!statuses.includes(query.status)) {
      throw bad('Invalid parameter: status');
    }
    filter.status = query.status;
  }

  if (query.location !== undefined) {
    filter.location = query.location.trim();
  }

  for (const [field, minKey, maxKey, max] of ranges) {
    const range = {};
    if (query[minKey] !== undefined) {
      range.$gte = number(query[minKey], minKey, 0, max);
    }
    if (query[maxKey] !== undefined) {
      range.$lte = number(query[maxKey], maxKey, 0, max);
    }
    if (range.$gte > range.$lte) {
      throw bad(`${minKey} > ${maxKey}`);
    }
    if (Object.keys(range).length > 0) {
      filter[field] = range;
    }
  }

  if (query.isOnline !== undefined) {
    if (!['true', 'false'].includes(query.isOnline)) {
      throw bad('Invalid parameter: isOnline');
    }
    filter.isOnline = query.isOnline === 'true';
  }

  if (query.search !== undefined) {
    const escaped = query.search.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const pattern = { $regex: escaped, $options: 'i' };
    filter.$or = [{ name: pattern }, { location: pattern }];
  }

  const field = query.sort ?? 'createdAt';
  if (!sortFields.includes(field)) {
    throw bad('Invalid parameter: sort');
  }
  if (query.order !== undefined && !['asc', 'desc'].includes(query.order)) {
    throw bad('Invalid parameter: order');
  }

  const page = number(query.page ?? '1', 'page', 1, 10000, true);
  const limit = number(query.limit ?? '10', 'limit', 1, 100, true);

  return {
    filter,
    sort: { [field]: query.order === 'asc' ? 1 : -1, _id: 1 },
    page,
    limit,
    skip: (page - 1) * limit
  };
}
