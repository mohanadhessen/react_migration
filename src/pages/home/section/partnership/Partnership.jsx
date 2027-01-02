import PrimaryBtn from '../../../../components/primary-btn/PrimaryBtn'
import styles from './Partnership.module.css'
import UploadCard from './compoents/uploadcard/UploadCard'


const questions = [
  {
    title: '1. Running everything yourself?',
    problem: 'Every order, hire and problem lands on your desk, so growth keeps waiting.',
    solution: 'We run your daily operations, so you can focus on where the business goes next.'
  },
  {
    title: '2. Not sure where money is leaking?',
    problem: 'Sales are coming in, but something in the way you work is holding profit back.',
    solution: 'We start with an assessment and gap analysis, so you know what to fix first.'
  },
  {
    title: '3. Worried about handing over control?',
    problem: 'You need to know who decides what, and where you stand.',
    solution: 'We draft a partnership agreement that sets out roles and profit shares before we begin.'
  },
  {
    title: '4. Tired of fees with no results?',
    problem: "You pay for advice, then you're left to carry it out alone.",
    solution: 'We work for a share of the profits, distributed monthly.'
  },
  {
    title: '5. Can’t tell how your business is really doing?',
    problem: 'You only find out about a bad month when it’s already over.',
    solution: 'We track your performance and show you what needs attention, so you can act early.'
  }
]

function Question({ title, problem, solution }) {
  return (
    <div className={styles.questionContainer}>
      <h3 className={styles.questionTitle}>{title}</h3>
      <p className={styles.questionProblem}>{problem}</p>
      <p className={styles.questionSolution}>{solution}</p>
    </div>
  )
}

function Partnership() {
  return (
    <section className={styles.partnership}>
      <h1 className={styles.partnershipHeader}>
        Worried about losing control as your business grows?
      </h1>
      <p className={styles.subText}>
        Growth brings new challenges and risks. We set up management systems, track performance and help you scale.
      </p>
      <div className={styles.partnershipContent}>
        <div className={styles.uploadFileContainer} >
          <p className={styles.uploadFileHeader}>Partnership Application</p>
          <div className={styles.uploadCardContainer}>
            <UploadCard name={'Articles of Incorporation & Commercial License *'} />
            <UploadCard name={'Current & Future Organizational Structure'} />
            <UploadCard name={'Signature Authorization'} />
            <UploadCard name={'Revenue Model & Pricing Policy'} />
            <UploadCard name={'OPEX Breakdown (Salaries, Rent, Materials, Marketing)'} />
            <UploadCard name={'Operational Risk Register & Contingency Plans'} />
            <UploadCard name={'Insurance & Special Licenses'} />
            <UploadCard name={'Bank Statement – Last 9 Months'} />
          </div>
          <PrimaryBtn>
            Submit request
          </PrimaryBtn>
        </div>
        <div className={styles.questionsContainer}>
          {questions.map((item) => (
            <Question key={item.title} {...item} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Partnership
