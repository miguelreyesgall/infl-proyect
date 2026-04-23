import { useEffect, useState } from 'react'
import { fetchCase } from './api'
import Navbar from './components/Navbar'
import ProgressBar from './components/ProgressBar'
import Timeline from './components/Timeline'
import StepLanding from './components/StepLanding'
import StepRegistration from './components/StepRegistration'
import StepBackground from './components/StepBackground'
import StepSocialMedia from './components/StepSocialMedia'
import StepPortfolio from './components/StepPortfolio'
import StepScheduling from './components/StepScheduling'
import StepAdvisor from './components/StepAdvisor'
import StepCertificate from './components/StepCertificate'

function now() {
  return new Date().toLocaleTimeString('es-CO', { hour: '2-digit', minute: '2-digit' })
}

export default function App() {
  const [step, setStep] = useState(0)
  const [caseData, setCaseData] = useState(null)
  const [events, setEvents] = useState([])
  const [decisionData, setDecisionData] = useState(null)

  useEffect(() => {
    fetchCase().then(setCaseData).catch(() => {})
  }, [])

  const pushEvent = (e) => {
    setEvents((prev) => [...prev, { time: now(), label: e.label }])
  }

  const reset = () => {
    setStep(0)
    setEvents([])
    setDecisionData(null)
  }

  if (!caseData) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-bg">
        <div className="font-mono text-sm text-text-dim">Cargando caso...</div>
      </div>
    )
  }

  if (step === 0) {
    return (
      <div className="min-h-screen bg-bg">
        <Navbar />
        <StepLanding
          onStart={() => {
            setEvents([{ time: now(), label: `Caso #${caseData.case_id} iniciado` }])
            setStep(1)
          }}
        />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-bg">
      <Navbar caseId={caseData.case_id} />
      <ProgressBar current={step} />

      <main className="mx-auto max-w-7xl">
        <div className="grid lg:grid-cols-[1fr_260px]">
          <div>
            {step === 1 && (
              <StepRegistration
                caseData={caseData}
                onNext={() => {
                  pushEvent({ label: 'Agentes IA iniciaron la verificación' })
                  setStep(2)
                }}
                onEvent={pushEvent}
              />
            )}
            {step === 2 && (
              <StepBackground onEvent={pushEvent} onNext={() => setStep(3)} />
            )}
            {step === 3 && (
              <StepSocialMedia onEvent={pushEvent} onNext={() => setStep(4)} />
            )}
            {step === 4 && (
              <StepPortfolio onEvent={pushEvent} onNext={() => setStep(5)} />
            )}
            {step === 5 && (
              <StepScheduling onEvent={pushEvent} onNext={() => setStep(6)} />
            )}
            {step === 6 && (
              <StepAdvisor
                caseId={caseData.case_id}
                onEvent={pushEvent}
                onApprove={(data) => {
                  setDecisionData(data)
                  setStep(7)
                }}
                onReject={() => {
                  setDecisionData({ decision: 'reject' })
                  setStep(7)
                }}
              />
            )}
            {step === 7 && (
              <StepCertificate
                caseData={caseData}
                decisionData={decisionData}
                onReset={reset}
              />
            )}
          </div>

          <div className="hidden border-l border-border p-6 lg:block">
            <Timeline events={events} />
          </div>
        </div>
      </main>

      <footer className="border-t border-border bg-bg-elevated/60 py-4">
        <div className="mx-auto max-w-7xl px-6 text-center font-mono text-[10px] uppercase tracking-[0.18em] text-text-muted">
          Todo el análisis de esta plataforma es ejecutado por agentes de IA · Los humanos solo toman la decisión final
        </div>
      </footer>
    </div>
  )
}
