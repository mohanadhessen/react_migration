import { useCallback, useEffect, useRef } from 'react'

function hasSelectedText() {
  return Boolean(window.getSelection()?.toString().trim())
}

function useSingleClick(onSingleClick, delay = 150) {
  const timeoutRef = useRef(null)
  const onSingleClickRef = useRef(onSingleClick)

  useEffect(() => {
    onSingleClickRef.current = onSingleClick
  }, [onSingleClick])

  const cancelPendingClick = useCallback(() => {
    if (timeoutRef.current !== null) {
      clearTimeout(timeoutRef.current)
      timeoutRef.current = null
    }
  }, [])

  const handleClick = useCallback((event) => {
    if (event.detail > 1 || hasSelectedText()) {
      cancelPendingClick()
      return
    }

    cancelPendingClick()
    timeoutRef.current = setTimeout(() => {
      timeoutRef.current = null
      if (!hasSelectedText()) onSingleClickRef.current()
    }, delay)
  }, [cancelPendingClick, delay])

  useEffect(() => cancelPendingClick, [cancelPendingClick])

  return handleClick
}

export default useSingleClick
