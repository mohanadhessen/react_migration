import styles from './MobileNav.module.css'
import { useDisclosure } from '@mantine/hooks'
import { Burger } from '@mantine/core'
import Logo from '../../../../components/logo/Logo'

function MobileNav() {
  const [opened, { toggle }] = useDisclosure()
  return <nav className={styles.mobileNavContainer}>
    <Logo />
    <Burger lineSize={4} size="lg" opened={opened} onClick={toggle} aria-label="Toggle navigation" color='white' radius="md"/>
  </nav>
}

export default MobileNav
