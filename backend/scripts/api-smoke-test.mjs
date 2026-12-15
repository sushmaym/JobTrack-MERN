// End-to-end API smoke test. Requires the backend running (npm run dev) on API_URL.
// Creates one test record and deletes it at the end.

const API_URL = process.env.API_URL || 'http://localhost:5000/api';
let passed = 0;
let failed = 0;

const check = (label, condition, detail = '') => {
  if (condition) {
    passed += 1;
    console.log(`PASS  ${label}`);
  } else {
    failed += 1;
    console.log(`FAIL  ${label} ${detail}`);
  }
};

const request = async (method, path, body) => {
  const response = await fetch(`${API_URL}${path}`, {
    method,
    headers: { 'Content-Type': 'application/json' },
    body: body ? JSON.stringify(body) : undefined,
  });
  let data = null;
  try {
    data = await response.json();
  } catch {
    data = null;
  }
  return { status: response.status, data };
};

const run = async () => {
  const marker = `SmokeTest-${Date.now()}`;
  let createdId = null;

  try {
    const health = await request('GET', '/health');
    check('Health endpoint responds 200', health.status === 200, `(got ${health.status})`);

    const created = await request('POST', '/applications', {
      companyName: marker,
      jobRole: 'Smoke Test Role',
      jobType: 'Internship',
      location: 'Test City',
      applicationDate: '2026-12-01',
      jobUrl: 'https://example.com/job',
      salary: '1000',
      status: 'Applied',
    });
    check('POST creates application (201)', created.status === 201, `(got ${created.status})`);
    createdId = created.data?._id;
    check('Created record has _id', Boolean(createdId));

    const fetched = await request('GET', `/applications/${createdId}`);
    check('GET by ID returns the record', fetched.status === 200 && fetched.data.companyName === marker);

    const updated = await request('PUT', `/applications/${createdId}`, { status: 'Interview' });
    check('PUT updates status', updated.status === 200 && updated.data.status === 'Interview', `(got ${updated.status})`);

    const searched = await request('GET', `/applications?search=${encodeURIComponent(marker)}`);
    check('Search by company name finds record', searched.status === 200 && searched.data.some((a) => a._id === createdId));

    const filtered = await request('GET', `/applications?status=Interview&search=${encodeURIComponent(marker)}`);
    check('Filter by status finds record', filtered.status === 200 && filtered.data.some((a) => a._id === createdId));

    const wrongFilter = await request('GET', `/applications?search=${encodeURIComponent(marker)}&status=Applied`);
    check('Filter excludes non-matching status', wrongFilter.status === 200 && !wrongFilter.data.some((a) => a._id === createdId));

    const stats = await request('GET', '/applications/stats');
    check('Stats endpoint returns totals', stats.status === 200 && typeof stats.data.total === 'number' && Array.isArray(stats.data.distribution));

    const invalid = await request('POST', '/applications', { jobRole: 'No company' });
    check('Missing required field returns 400', invalid.status === 400 && invalid.data?.errors?.companyName, `(got ${invalid.status})`);

    const badStatus = await request('POST', '/applications', { companyName: 'X', jobRole: 'Y', status: 'Hired' });
    check('Invalid status returns 400', badStatus.status === 400, `(got ${badStatus.status})`);

    const badUrl = await request('POST', '/applications', { companyName: 'X', jobRole: 'Y', jobUrl: 'not-a-url' });
    check('Invalid job URL returns 400', badUrl.status === 400, `(got ${badUrl.status})`);

    const badId = await request('GET', '/applications/not-a-valid-id');
    check('Invalid ID returns 400', badId.status === 400, `(got ${badId.status})`);

    const missing = await request('GET', '/applications/000000000000000000000000');
    check('Missing record returns 404', missing.status === 404, `(got ${missing.status})`);
  } finally {
    if (createdId) {
      const deleted = await request('DELETE', `/applications/${createdId}`);
      check('DELETE removes record', deleted.status === 200, `(got ${deleted.status})`);
      const gone = await request('GET', `/applications/${createdId}`);
      check('Deleted record returns 404', gone.status === 404, `(got ${gone.status})`);
    }
  }

  console.log(`\n${passed} passed, ${failed} failed`);
  process.exit(failed === 0 ? 0 : 1);
};

run().catch((error) => {
  console.error('Smoke test could not run. Is the backend started on', API_URL, '?');
  console.error(error.message);
  process.exit(1);
});
