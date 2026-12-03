const { formatDistance, formatDistanceStrict } = require('date-fns');

// v2+ argument order is (date, baseDate); v1 was (dateToCompare, date), so the arguments are swapped.
const sinceText = (from, to) => formatDistance(to, from);

const sinceTextWithSuffix = (from, to) => formatDistance(to, from, { addSuffix: true });

// The v1 strict distance helper floored partial units; v2+ rounds by default.
const exactGap = (from, to) => formatDistanceStrict(to, from, { roundingMethod: 'floor' });

module.exports = { sinceText, sinceTextWithSuffix, exactGap };
