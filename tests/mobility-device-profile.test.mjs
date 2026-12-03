// Flow contract: a single physical device may have several interfaces and
// remain associated with its card or place when transport identifiers change.
import assert from 'node:assert/strict';
import test from 'node:test';
import {
  buildMobilityDeviceProfile,
  buildMobilityDeviceLink,
  MobilityDeviceInterfaceKind as Interface,
  SchemaOrgIndividualProductClaim,
} from '../dist/location-proximity.js';
import { REPOSITORY_SAFE_EXAMPLES as safe } from '../dist/repository-privacy.js';

const deviceId = `urn:uuid:${safe.resourceUuid}`;
const device = { identifier: deviceId, identifierValue: safe.resourceUuid, name: 'Example tracker' };
const interfaces = [
  { key: 'nearby', kind: Interface.Bluetooth },
  { key: 'position', kind: Interface.Gnss },
  { key: 'uplink', kind: Interface.Cellular },
];
const start = '2026-12-02T18:00:00Z';

test('separate interfaces retain one device and independent person, animal or installation references', () => {
  const original = buildMobilityDeviceProfile(device, interfaces);
  const updated = buildMobilityDeviceProfile(device, [interfaces[0], interfaces[1], { key: 'new-uplink', kind: Interface.Cellular }]);
  assert.deepEqual(updated.claims, original.claims);
  assert.equal(original.claims[SchemaOrgIndividualProductClaim.identifier], deviceId);
  assert.equal(original.interfaces.length, 3);

  for (const kind of ['person', 'animal', 'place']) {
    const target = { kind, reference: `example-${kind}` };
    const linked = buildMobilityDeviceLink({ deviceReference: deviceId, target, effectiveFrom: start });
    assert.deepEqual(linked.target, target);
    assert.equal(linked.deviceReference, updated.claims[SchemaOrgIndividualProductClaim.identifier]);
    assert.equal(linked.effectiveFrom, '2026-12-02T18:00:00.000Z');
  }
});

test('rejects duplicate interface references, transport identifiers and invalid assignment windows', () => {
  assert.throws(() => buildMobilityDeviceProfile(device, [interfaces[0], { key: 'nearby', kind: Interface.Wifi }]), /duplicate/u);
  assert.throws(() => buildMobilityDeviceProfile(device, [{ ...interfaces[0], address: 'private-radio-address' }]), /interface/u);
  for (const address of ['aa:bb:cc:dd:ee:ff', 'aa-bb-cc-dd-ee-ff', 'aabbccddeeff']) {
    assert.throws(() => buildMobilityDeviceProfile(device, [{ key: address, kind: Interface.Bluetooth }]), /interface/u);
  }
  assert.throws(() => buildMobilityDeviceProfile(device, [{ key: 'radio', kind: 'unknown' }]), /interface/u);
  const link = { deviceReference: deviceId, target: { kind: 'animal', reference: 'example-animal' }, effectiveFrom: start };
  assert.throws(() => buildMobilityDeviceLink({ ...link, effectiveUntil: start }), /window/u);
  assert.throws(() => buildMobilityDeviceLink({ ...link, deviceReference: 'nearby' }), /device reference/u);
  assert.throws(() => buildMobilityDeviceLink({ ...link, target: { kind: 'unknown', reference: 'example' } }), /target/u);
});
