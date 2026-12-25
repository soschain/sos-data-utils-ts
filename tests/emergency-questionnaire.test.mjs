// Flow contract: published LOINC panels have versioned definitions and round-trip only coded answers for the exact card.
import assert from 'node:assert/strict'
import test from 'node:test'
import * as sos from '../dist/index.js'
import { REPOSITORY_SAFE_EXAMPLES } from '../dist/repository-privacy.js'

const subject = `Patient/${REPOSITORY_SAFE_EXAMPLES.resourceUuid}`
const hearingPanel = '93165-9'
const hearingQuestion = '95744-9'
const severeHearing = 'http://loinc.org|LA10944-9'

test('preserves severe hearing impairment as a coded answer bound to its panel, version and card', () => {
  const definition = sos.getEmergencySupportQuestionnaire(hearingPanel)
  const claims = sos.encodeEmergencySupportAnswers(hearingPanel, subject, { [hearingQuestion]: severeHearing })

  assert.equal(definition['Questionnaire.code[0]'], `http://loinc.org|${hearingPanel}`)
  assert.match(definition['Questionnaire.url'], /^urn:uuid:[0-9a-f-]{36}$/u)
  assert.equal(claims['QuestionnaireResponse.questionnaire'], `${definition['Questionnaire.url']}|${definition['Questionnaire.version']}`)
  assert.deepEqual(sos.decodeEmergencySupportAnswers(hearingPanel, subject, claims), { [hearingQuestion]: severeHearing })
  assert.throws(() => sos.decodeEmergencySupportAnswers(hearingPanel, `${subject}-other`, claims), /subject/u)
  assert.throws(() => sos.decodeEmergencySupportAnswers('45993-3', subject, claims), /version/u)
  assert.throws(() => sos.encodeEmergencySupportAnswers(hearingPanel, subject, { [hearingQuestion]: 'Severe' }), /answer/u)
})

test('preserves selected clinical references in their own LOINC panel', () => {
  const diagnosesPanel = '101601-3'
  const condition = `Condition/${REPOSITORY_SAFE_EXAMPLES.resourceUuid}`
  const definition = sos.getEmergencySupportQuestionnaire(diagnosesPanel)
  const claims = sos.encodeEmergencyDiagnosisSelection(subject, [condition])

  assert.equal(definition['Questionnaire.code[0]'], `http://loinc.org|${diagnosesPanel}`)
  assert.deepEqual(sos.decodeEmergencyDiagnosisSelection(subject, claims), [condition])
  assert.throws(() => sos.decodeEmergencySupportAnswers(hearingPanel, subject, claims), /version/u)
  assert.throws(() => sos.encodeEmergencyDiagnosisSelection(subject, [subject]), /condition/u)
  assert.throws(() => sos.encodeEmergencyDiagnosisSelection(subject, [condition, condition]), /condition/u)
})

test('rejects a coded mobility answer while its controlling question is unanswered', () => {
  const mobilityPanel = '96099-7'
  const deviceType = 'wheelchair-type'
  const wheelchairAnswer = { wheelchair: 'http://loinc.org|LA33-6' }
  const deviceAnswer = sos.emergencySupportAnswerLists['LL4186-4'].options[0]
  const answers = { [deviceType]: `http://loinc.org|${deviceAnswer.code}` }

  assert.throws(() => sos.encodeEmergencySupportAnswers(mobilityPanel, subject, answers), /answer_item/u)
  Object.assign(answers, wheelchairAnswer)
  const claims = sos.encodeEmergencySupportAnswers(mobilityPanel, subject, answers)
  assert.deepEqual(sos.decodeEmergencySupportAnswers(mobilityPanel, subject, claims), answers)
})
