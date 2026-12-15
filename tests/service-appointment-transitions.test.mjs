// Flow contract: appointment decisions reuse FHIR statuses, preserve provider arrival as a distinct state and reject changes to a completed booking.
import assert from 'node:assert/strict'
import test from 'node:test'
import * as scheduling from '../dist/scheduling.js'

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
