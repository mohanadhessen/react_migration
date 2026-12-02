import { useState, useEffect, useRef } from 'react'
import styles from './DropDown.module.css'




function DropDown({ trigger, children }) {
  const [open, setOpen] = useState(false);
  const dropDownRef = useRef()

  useEffect(() => {
    const handler = (event) => {
      if (dropDownRef.current && !dropDownRef.current.contains(event.target)) {
        setOpen(false)
      }
    }

    document.addEventListener('click', handler)
    return () => {
      document.removeEventListener('click', handler)
    }
  }, [])


  return (
    <div className={styles.dropDown} ref={dropDownRef}>
      {trigger({ open, setOpen })}
      {open && <div className={styles.dropDownContent}>{children}</div>}
    </div>
  );
}
export default DropDown
