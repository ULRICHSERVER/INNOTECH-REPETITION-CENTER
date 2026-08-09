/**
 * Automated Verification & Testing Suite for IRC Plans, Subscriptions, Features, and Limit Enforcement
 *
 * Runs against the local running express server http://localhost:3000
 */

import http from 'http';

const BASE_URL = 'http://localhost:3000';

async function request(method: string, path: string, body?: any): Promise<{ status: number; data: any }> {
  return new Promise((resolve, reject) => {
    const url = new URL(path, BASE_URL);
    const options: http.RequestOptions = {
      method,
      hostname: url.hostname,
      port: url.port,
      path: url.pathname + url.search,
      headers: {
        'Content-Type': 'application/json'
      }
    };

    const req = http.request(options, (res) => {
      let data = '';
      res.on('data', (chunk) => (data += chunk));
      res.on('end', () => {
        try {
          const parsed = JSON.parse(data);
          resolve({ status: res.statusCode || 200, data: parsed });
        } catch (e) {
          resolve({ status: res.statusCode || 200, data });
        }
      });
    });

    req.on('error', (err) => reject(err));

    if (body) {
      req.write(JSON.stringify(body));
    }
    req.end();
  });
}

async function runTests() {
  console.log('====================================================');
  console.log('STARTING IRC PLANS & LIMIT ENFORCEMENT TEST SUITE');
  console.log('====================================================\n');

  let passed = 0;
  let failed = 0;

  function assert(condition: boolean, message: string) {
    if (condition) {
      console.log(`✅ [PASS] ${message}`);
      passed++;
    } else {
      console.error(`❌ [FAIL] ${message}`);
      failed++;
    }
  }

  try {
    // 1. Fetch Plans
    console.log('--- TEST 1: Fetch Configured Plans ---');
    const plansRes = await request('GET', '/api/plans');
    assert(plansRes.status === 200, 'GET /api/plans returns HTTP 200');
    assert(Array.isArray(plansRes.data), 'GET /api/plans returns array of plans');
    const planCodes = (plansRes.data || []).map((p: any) => p.code);
    assert(planCodes.includes('FREE'), 'Plans catalog includes FREE tier');
    assert(planCodes.includes('PRO'), 'Plans catalog includes PRO tier');
    assert(planCodes.includes('PREMIUM'), 'Plans catalog includes PREMIUM tier');
    assert(planCodes.includes('UNLIMITED'), 'Plans catalog includes UNLIMITED tier');

    // 2. Create Custom Plan
    console.log('\n--- TEST 2: Create New Custom Plan ---');
    const newPlanCode = `TESTPLAN_${Date.now()}`;
    const createPlanRes = await request('POST', '/api/plans', {
      code: newPlanCode,
      name: 'Test Starter Plan',
      description: 'Test plan with strict 2 learner limit for enforcement testing.',
      price: 5000,
      currency: 'XAF',
      billingCycle: 'Monthly',
      features: {
        chat: true,
        reports: false,
        financeFeatures: false,
        advertisements: true,
        offlineStorage: false,
        backup: false,
        advancedAnalytics: false
      },
      limits: {
        maxCenters: 1,
        maxAdmins: 1,
        maxParents: 2,
        maxLearners: 2,
        maxRepetitions: 5,
        maxStorageMB: 100
      },
      status: 'Published'
    });
    assert((createPlanRes.status === 200 || createPlanRes.status === 201) && createPlanRes.data.success, 'POST /api/plans creates custom plan successfully');
    const createdPlan = createPlanRes.data.plan;
    assert(createdPlan && createdPlan.limits.maxLearners === 2, 'Custom plan has maxLearners limit set to 2');

    // 3. Subscribe to Test Plan
    console.log('\n--- TEST 3: Subscribe Center to Test Plan ---');
    const subRes = await request('POST', '/api/subscriptions', {
      planId: createdPlan.id,
      planCode: createdPlan.code,
      centerId: 'CTR-001',
      centerName: 'INNOTECH REPETITION CENTER',
      billingCycle: 'Monthly',
      paymentMethod: 'MTN Mobile Money',
      notes: 'Activated test plan for limit verification'
    });
    assert((subRes.status === 200 || subRes.status === 201) && subRes.data.success, 'POST /api/subscriptions activates test subscription');

    // 4. Usage Stats & Limit Check Verification
    console.log('\n--- TEST 4: Fetch Usage Stats & Check Limits ---');
    const usageRes = await request('GET', '/api/usage/stats');
    assert(usageRes.status === 200, 'GET /api/usage/stats returns HTTP 200');
    assert(usageRes.data.activePlan?.code === newPlanCode, 'Active plan updated to custom test plan');

    // 5. Check Limit Endpoint directly
    console.log('\n--- TEST 5: Direct API Limit Check Evaluation ---');
    const checkLimitRes = await request('POST', '/api/usage/check-limit', {
      resourceType: 'learners',
      requestedIncrement: 10
    });
    assert(checkLimitRes.status === 200, 'POST /api/usage/check-limit returns HTTP 200');
    assert(checkLimitRes.data.allowed === false, 'Limit check correctly denies requested increment exceeding cap');
    assert(checkLimitRes.data.limitReached === true, 'Limit check reports limitReached = true');

    // 6. Test Renewal Endpoint
    console.log('\n--- TEST 6: Renew Subscription ---');
    const activeSubId = usageRes.data.activeSubscription?.id;
    if (activeSubId) {
      const renewRes = await request('POST', `/api/subscriptions/${activeSubId}/renew`);
      assert(renewRes.status === 200 && renewRes.data.success, 'POST /api/subscriptions/:id/renew succeeds');
    }

    // 7. Upgrade Back to PRO Plan
    console.log('\n--- TEST 7: Upgrade Back to PRO Plan ---');
    const proPlan = plansRes.data.find((p: any) => p.code === 'PRO');
    if (proPlan) {
      const upgradeSubRes = await request('POST', '/api/subscriptions', {
        planId: proPlan.id,
        planCode: proPlan.code,
        centerId: 'CTR-001',
        centerName: 'INNOTECH REPETITION CENTER',
        billingCycle: 'Monthly',
        paymentMethod: 'MTN Mobile Money',
        notes: 'Restored Pro Plan subscription'
      });
      assert((upgradeSubRes.status === 200 || upgradeSubRes.status === 201) && upgradeSubRes.data.success, 'Upgraded subscription back to PRO Plan');
    }

  } catch (err) {
    console.error('Test suite error:', err);
    failed++;
  }

  console.log('\n====================================================');
  console.log(`TEST SUITE COMPLETE: ${passed} PASSED, ${failed} FAILED`);
  console.log('====================================================');
}

runTests();
