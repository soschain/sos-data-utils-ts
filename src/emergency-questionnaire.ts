import { FhirCodeSystems, QuestionnaireClaim } from 'fhir-data-utils-ts'
import {
  questionnaireFhirToFlat,
  questionnaireResponseFhirToFlat,
  questionnaireResponseFlatToFhir,
} from 'fhir-data-utils-ts/converters'
import { emergencySupportCatalog } from './emergency-support-catalog.js'

export type EmergencySupportText = Readonly<{en: string; es: string}>
type Coding = {system: string; code: string}
type AnswerList = Readonly<{system: string; options: readonly Readonly<{code: string; label: EmergencySupportText}>[]}>
type FlatResponse = Parameters<typeof questionnaireResponseFlatToFhir>[0]
export type EmergencySupportQuestion = Readonly<{
  id: string
  code: string
  label: EmergencySupportText
  answerList: string
  widget: string
  when?: Readonly<{item: string; value: string}>
}>
type Panel = Readonly<{id: string; code: string; label: EmergencySupportText; items: readonly EmergencySupportQuestion[]}>
type PanelAnswers = Readonly<Record<string, string>>

export const emergencySupportDefinitionVersion = 1
export const emergencySupportPanels: readonly Panel[] = emergencySupportCatalog.panels
export const emergencySupportAnswerLists: Readonly<Record<string, AnswerList>> = emergencySupportCatalog.answerLists
export const emergencyActiveDiagnosesPanel = {
  id: 'd169c216-1936-4043-b6a9-79b4daa2dd1c',
  code: '101601-3',
  label: { en: 'Active diagnoses', es: 'Diagnósticos activos' },
} as const
const diagnosisItemId = 'condition'

function getPanel(code: string): Panel {
  const panel = emergencySupportPanels.find(candidate => candidate.code === code)
  if (!panel) throw new TypeError('emergency_support_panel_invalid')
  return panel
}

function answerList(question: EmergencySupportQuestion): AnswerList {
  return emergencySupportAnswerLists[question.answerList]
}

export function visibleEmergencySupportQuestion(question: EmergencySupportQuestion, answers: Readonly<Record<string, unknown>>) {
  return !question.when || answers[question.when.item] === question.when.value
}

function readAnswerCoding(question: EmergencySupportQuestion, value: string): Coding {
  const list = answerList(question)
  const option = list.options.find(({ code }) => `${list.system}|${code}` === value)
  if (!option) throw new TypeError('emergency_support_answer_invalid')
  return { system: list.system, code: option.code }
}

export function getEmergencySupportQuestionnaire(panelCode: string) {
  const isDiagnosesPanel = panelCode === emergencyActiveDiagnosesPanel.code
  const panel = isDiagnosesPanel ? { ...emergencyActiveDiagnosesPanel, items: [] } : getPanel(panelCode)
  return questionnaireFhirToFlat({
    resourceType: 'Questionnaire',
    id: panel.id,
    url: `urn:uuid:${panel.id}`,
    version: String(emergencySupportDefinitionVersion),
    status: 'active',
    code: [{ system: FhirCodeSystems.Loinc, code: panel.code }],
    item: isDiagnosesPanel ? [{ linkId: diagnosisItemId, type: 'reference', repeats: true }] : panel.items.map(question => {
      const { system, options } = answerList(question)
      const condition = question.when
      const parent = condition && panel.items.find(item => item.id === condition.item)
      const enableWhen = condition && parent && [{
        question: parent.id, operator: '=', answerCoding: readAnswerCoding(parent, condition.value),
      }]
      return {
        linkId: question.id,
        type: 'choice',
        code: [{ system: FhirCodeSystems.Loinc, code: question.code }],
        answerOption: options.map(({ code }) => ({ valueCoding: { system, code } })),
        ...(enableWhen && { enableWhen }),
      }
    }),
  }, 'R4')
}

export function encodeEmergencySupportAnswers(panelCode: string, subject: string, answers: PanelAnswers) {
  const panel = getPanel(panelCode)
  for (const id of Object.keys(answers)) {
    if (!panel.items.some(question => question.id === id && visibleEmergencySupportQuestion(question, answers))) {
      throw new TypeError('emergency_support_answer_item_invalid')
    }
  }
  return encodeResponse(panelCode, subject,
    panel.items.filter(question => Object.hasOwn(answers, question.id)).map(question => ({
      linkId: question.id,
      answer: [{ valueCoding: readAnswerCoding(question, answers[question.id]) }],
    })),
  )
}

export function decodeEmergencySupportAnswers(panelCode: string, subject: string, claims: FlatResponse): PanelAnswers {
  getPanel(panelCode)
  const response = readResponse(panelCode, subject, claims)
  const items = (response.item ?? []) as {linkId: string; answer?: {valueCoding?: Coding}[]}[]
  const answers: Record<string, string> = Object.create(null)
  for (const item of items) {
    const coding = item.answer?.[0]?.valueCoding
    if (!coding || item.answer?.length !== 1 || Object.hasOwn(answers, item.linkId)) {
      throw new TypeError('emergency_support_answer_invalid')
    }
    answers[item.linkId] = `${coding.system}|${coding.code}`
  }
  validateDecodedResponse(claims, encodeEmergencySupportAnswers(panelCode, subject, answers))
  return { ...answers }
}

/** The Gateway resolves and authorizes these references against confirmed Conditions on this exact card. */
export function encodeEmergencyDiagnosisSelection(subject: string, references: readonly string[]) {
  if (new Set(references).size !== references.length || references.some(ref => !/^Condition\/[A-Za-z0-9.-]{1,64}$/u.test(ref))) {
    throw new TypeError('emergency_support_condition_reference_invalid')
  }
  return encodeResponse(emergencyActiveDiagnosesPanel.code, subject, references.length ? [{
    linkId: diagnosisItemId,
    answer: references.map(reference => ({ valueReference: { reference } })),
  }] : [])
}

export function decodeEmergencyDiagnosisSelection(subject: string, claims: FlatResponse): readonly string[] {
  const { code } = emergencyActiveDiagnosesPanel
  const response = readResponse(code, subject, claims)
  const items = (response.item ?? []) as {answer?: {valueReference?: {reference?: string}}[]}[]
  const references = (items[0]?.answer ?? []).map(answer => answer.valueReference?.reference ?? '')
  validateDecodedResponse(claims, encodeEmergencyDiagnosisSelection(subject, references))
  return references
}

function encodeResponse(panelCode: string, subject: string, item: readonly object[]) {
  if (!subject || /\s/u.test(subject)) throw new TypeError('emergency_support_subject_invalid')
  const definition = getEmergencySupportQuestionnaire(panelCode)
  return questionnaireResponseFhirToFlat({
    resourceType: 'QuestionnaireResponse',
    questionnaire: `${definition[QuestionnaireClaim.Url]}|${definition[QuestionnaireClaim.Version]}`,
    status: 'completed',
    subject: { reference: subject },
    ...(item.length ? { item } : {}),
  }, 'R4')
}

function readResponse(panelCode: string, subject: string, claims: FlatResponse) {
  const response = questionnaireResponseFlatToFhir(claims, getEmergencySupportQuestionnaire(panelCode), 'R4')
  if ((response.subject as {reference?: string} | undefined)?.reference !== subject || !subject) {
    throw new TypeError('emergency_support_subject_invalid')
  }
  return response
}

function validateDecodedResponse(claims: FlatResponse, expected: FlatResponse) {
  if (Object.keys(claims).length !== Object.keys(expected).length || Object.entries(expected).some(([key, value]) => claims[key] !== value)) {
    throw new TypeError('emergency_support_answer_shape_invalid')
  }
}
