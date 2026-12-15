// Flow contract: appointment decisions reuse FHIR statuses, preserve provider arrival as a distinct state and reject changes to a completed booking. Published service calendars remain distinct at shared places after availability changes.
import assert from 'node:assert/strict'
import test from 'node:test'
import * as scheduling from '../dist/scheduling.js'
import {buildOrganizationScopedResourceUrn} from '../dist/organization-scoped-resource-identity.js'
import {REPOSITORY_SAFE_EXAMPLES as fixtures} from '../dist/repository-privacy.js'

const {AppointmentStatuses:S}=scheduling

test('resolves booking, provider arrival and completion as separate transitions',()=>{
  const move=scheduling.serviceAppointmentStatusAfterAction
  assert.equal(move(S.Proposed,'accept'),S.Booked)
  assert.equal(move(S.Booked,'record-arrival'),S.Arrived)
  assert.equal(move(S.Arrived,'complete'),S.Fulfilled)
  assert.equal(move(S.Booked,'complete'),undefined)
  assert.equal(move(S.Fulfilled,'cancel'),undefined)
  assert.equal(move(S.Arrived,'accept'),undefined)
})

test('permits a booked cancellation and makes replay of a completed transition idempotent',()=>{
  const move=scheduling.serviceAppointmentStatusAfterAction
  assert.equal(move(S.Booked,'cancel'),S.Cancelled)
  assert.equal(move(S.Proposed,'reject'),S.Cancelled)
  assert.equal(move(S.Cancelled,'cancel'),S.Cancelled)
  assert.equal(move(S.Fulfilled,'complete'),S.Fulfilled)
  assert.equal(move(S.Proposed,'mark-paid'),undefined)
  assert.deepEqual(scheduling.serviceAppointmentActionsForStatus(S.Booked),['cancel','record-arrival'])
  assert.deepEqual(scheduling.serviceAppointmentActionsForStatus(S.Fulfilled),[])
})

test('closes overlapping whole-blood slots without changing the plasma calendar at the same place', () => {
  const location = 'Location/synthetic-donation-centre';
  const examples = fixtures.organizationScopedResources;
  const department = buildOrganizationScopedResourceUrn({parentUrn: examples.organizationUrn, kind: 'department', resourceUuid: examples.departmentUuid});
  const schedule = (serviceUuid, scheduleUuid) => buildOrganizationScopedResourceUrn({
    parentUrn: buildOrganizationScopedResourceUrn({parentUrn: department, kind: 'service', resourceUuid: serviceUuid}),
    kind: 'schedule', resourceUuid: scheduleUuid,
  });
  const exposed = {
    serviceType: 'http://terminology.hl7.org/CodeSystem/service-type|51',
    resourceActorReferencesByLocation: {[location]: [location]},
    startDate: '2026-12-14', endDate: '2026-12-20', timeZone: 'Europe/Madrid', exceptions: [],
  };
  const blood = {...exposed, scheduleUrnsByLocation: {[location]: schedule(examples.serviceUuid, examples.scheduleUuid)},
    healthcareServiceReference: 'HealthcareService/whole-blood', slotMinutes: 30,
    periods: [{daysOfWeek: [1], startTime: '09:00', endTime: '11:00', locationReferences: [location]}],
  };
  const plasma = {...exposed, scheduleUrnsByLocation: {[location]: schedule('09744179-386a-4a56-8860-f4b9e8603fcd', '16a5d113-2b18-453a-8183-c7124ded7ffe')},
    healthcareServiceReference: 'HealthcareService/plasma', slotMinutes: 60,
    periods: [{daysOfWeek: [4], startTime: '14:00', endTime: '16:00', locationReferences: [location]}],
  };
  const before = scheduling.expandAvailability(blood);
  const plasmaBefore = scheduling.expandAvailability(plasma);
  const changed = scheduling.expandAvailability({...blood, exceptions: [{
    effect: 'restrict', recurrence: {frequency: 'weekly', dayOfWeek: 1},
    startTime: '09:15', endTime: '10:15', locationReferences: [location],
  }]});
  assert.deepEqual(before.map(slot => slot.localStart), ['09:00', '09:30', '10:00', '10:30']);
  assert.deepEqual(changed.map(slot => slot.localStart), ['10:30']);
  assert.equal(changed[0].resource.meta.claims['Slot.start'], '2026-12-14T09:30:00.000Z');
  assert.deepEqual(scheduling.expandAvailability(plasma), plasmaBefore);
  assert.notEqual(changed[0].resource.meta.claims['Slot.schedule'], plasmaBefore[0].resource.meta.claims['Slot.schedule']);
});
