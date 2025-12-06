import React, { Suspense, useMemo, type FC } from "react"
import { useParams } from "react-router-dom"
import { ErrorBoundary } from "react-error-boundary"

const ErrorFallback: FC<{
  error: Error | null
  resetErrorBoundary?: () => void
}> = () => {
  return <div>Not implemented</div>
}

export const Day: FC = () => {
  const { id } = useParams<{ id: string }>()

  const DayComponent = useMemo(
    () =>
      React.lazy(() =>
        import(`./days/Day${id}.tsx`).then((m) => ({ default: m.default }))
      ),
    [id]
  )

  return (
    <ErrorBoundary
      FallbackComponent={ErrorFallback}
      onError={(error, info) => console.error("Day load error:", error, info)}
      resetKeys={[id]}
    >
      <Suspense fallback={<div>Loading day {id}…</div>}>
        <DayComponent />
      </Suspense>
    </ErrorBoundary>
  )
}
