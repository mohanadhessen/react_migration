import styles from './UploadCard.module.css'

import { useDropzone } from "react-dropzone";


const UPLOAD_ICON = <svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24">
  <path d="M0 0h24v24H0z" fill="none" />
  <g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8">
    <path d="M7 18a4.5 4.5 0 0 1-.5-9A6 6 0 0 1 18 10a4 4 0 0 1-.5 8" />
    <path d="M12 20v-8M9 15l3-3 3 3" />
  </g>
</svg>

function Basic() {
  const { acceptedFiles, getRootProps, getInputProps } = useDropzone();

  const files = acceptedFiles.map(file => (
    <li key={file.path}>
      {file.path} - {file.size} bytes
    </li>
  ));

  return (
    <section className="container">


    </section>
  );
}

function UploadCard({ name }) {
  const { acceptedFiles, getRootProps, getInputProps } = useDropzone();

  return <div className={styles.uploadCard} >

    <div {...getRootProps({ className: "dropzone" })}>
      <input {...getInputProps()} />
      <div className={styles.dragContainer}>
        <div className={styles.iconContainer}>
          {UPLOAD_ICON}
        </div>
        <p className={styles.mainText}>{name}</p>
        <p className={styles.subText}>PDF only. File size max 24 MB</p>
      </div>
    </div>



  </div>
}

export default UploadCard
