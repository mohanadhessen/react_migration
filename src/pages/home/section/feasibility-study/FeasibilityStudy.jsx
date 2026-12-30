import styles from './FeasibilityStudy.module.css'
import { Textarea, NumberInput, TextInput } from '@mantine/core'

const questions = [
  {
    title: '1. Not sure anyone will buy it?',
    problem: 'You love your idea, but you don’t know who your customer is, what they’ll pay, or who is already selling to them.',
    solution: 'We study your market and competitors, so you know who will buy from you and how to stand out.'
  },
  {
    title: '2. Afraid you won’t get your money back?',
    problem: 'You’re about to spend your savings without knowing what you’ll earn or when.',
    solution: 'We calculate your costs, income and returns (IRR and NPV), so you see if it’s worth your money.'
  },
  {
    title: '3. Worried about what you can’t see coming?',
    problem: 'A new competitor, a license or a rising cost could stop you after you’ve paid.',
    solution: 'We find your risks and opportunities early, so you can plan for them.'
  },
  {
    title: '4. Lost on what to do first?',
    problem: 'You’re ready to start, but you don’t know how to reach your first customer.',
    solution: 'We give you an initial marketing plan that shows where to start.'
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


function FeasibilityStudy() {
  return (
    <section id="services" className={styles.feasibilityStudy}>
      <h1 className={styles.feasibilityStudyHeader}>
        a great idea, or an expensive mistake?
      </h1>
      <p className={styles.subText}>Find out before you pay for rent, equipment and staff.</p>
      <div className={styles.applicationContainer}>
        <div className={styles.feasibilityStudyQuestionsContainer}>
          {questions.map((item) => (
            <Question key={item.title} {...item} />
          ))}
        </div>
        <div className={styles.applicationInputFilds}>
          <p className={styles.applicationInputFildsHeader}>Feasibility Study Application</p>
          <div className={styles.formFields}>
            <Textarea
              minRows={6}
              autosize
              label="Detailed Project Description"
              placeholder="Describe your project in detail including the industry, target market, and your goals..."
              classNames={{ input: styles.formInput }}
              styles={{
                label: {
                  marginBottom: "8px",
                },
              }}
            />

            <NumberInput
              label="Estimated Project Cost "
              thousandSeparator=","
              placeholder="50,000"
              classNames={{ input: styles.formInput }}
              allowNegative={false}
              styles={{
                label: {
                  marginBottom: "8px",
                },
              }}
            />

            <TextInput
              label="Funding Source"
              placeholder="savings, Bank loan, Investor"
              styles={{
                label: {
                  marginBottom: "8px",
                },
              }}
            />
            <button type="submit" className={styles.submitBtn}>Submit request</button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default FeasibilityStudy
