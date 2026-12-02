import { useEffect, useState } from 'react'
import Alert from '@mui/material/Alert'
import Snackbar from '@mui/material/Snackbar'

const listeners = new Set()
let nextToastId = 0

const toast = {
  add(options) {
    const id = ++nextToastId
    listeners.forEach((listener) => listener({ ...options, id }))
    return id
  },
}

function Toaster() {
  const [currentToast, setCurrentToast] = useState(null)

  useEffect(() => {
    listeners.add(setCurrentToast)
    return () => listeners.delete(setCurrentToast)
  }, [])

  const severity = currentToast?.type === 'loading'
    ? 'info'
    : currentToast?.type || 'info'

  return (
    <Snackbar
      open={Boolean(currentToast)}
      autoHideDuration={5000}
      anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
      onClose={() => setCurrentToast(null)}
    >
      {currentToast && (
        <Alert
          onClose={() => setCurrentToast(null)}
          severity={severity}
          variant="filled"
          role="status"
        >
          {currentToast.description || currentToast.title}
        </Alert>
      )}
    </Snackbar>
  )
}

export { Toaster, toast }
