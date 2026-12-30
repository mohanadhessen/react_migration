import { useEffect, useState } from 'react'
import { Menu, HoverCard, Modal, CopyButton, Tooltip, Text } from '@mantine/core'
import { useDisclosure } from '@mantine/hooks'
import 'react-loading-skeleton/dist/skeleton.css'
import { STAR_ICON, EMPTY_STATE_ICON } from '../../../../../assets/icons/DashboardIcons.jsx'
import { ELLIPSIS_ICON, DELETE_ICON } from '../../../../../assets/icons/general/GeneralIcons.jsx'
import { actionRequired as actionRequiredAsync } from '../../../../../hooks/actionRequired.js'
import Table from '../../../../../components/table/Table'
import TableSkeleton from '../../../../../components/table-skeleton/TableSkeleton'
import styles from './DesktopTable.module.css'
import { Carousel } from '@mantine/carousel';
import useSingleClick from '../../../../../hooks/useSingleClick'


const EMAIL_ICON = <svg xmlns="http://www.w3.org/2000/svg" height="1.2em" viewBox="0 0 24 24">
  <path d="M0 0h24v24H0z" fill="none" />
  <g fill="none">
    <path fill="currentColor" d="M2.09 8.78c0-1.96 0-2.94.6-3.2s1.32.4 2.76 1.74l5.2 4.8c.64.6.96.9 1.35.9s.71-.3 1.36-.9l5.2-4.8c1.43-1.34 2.15-2 2.75-1.74s.6 1.24.6 3.2V12c0 3.77 0 5.66-1.17 6.83S17.68 20 13.91 20H10.1c-3.77 0-5.66 0-6.83-1.17S2.09 15.77 2.09 12z" opacity=".2" />
    <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M9.75 20h4.5c3.77 0 5.65 0 6.83-1.17s1.17-3.06 1.17-6.83s0-5.66-1.17-6.83C19.9 4 18.02 4 14.25 4h-4.5C5.98 4 4.1 4 2.92 5.17S1.75 8.23 1.75 12s0 5.66 1.17 6.83C4.1 20 5.98 20 9.75 20" />
    <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="m3.27 5.12l4.47 4.5c2 2.01 3 3.02 4.25 3.02s2.25-1 4.26-3.02l4.48-4.5" />
  </g>
</svg>


const PHONE_ICON = <svg xmlns="http://www.w3.org/2000/svg" height="1.2em" viewBox="0 0 24 24">
  <path d="M0 0h24v24H0z" fill="none" />
  <g fill="none">
    <path fill="currentColor" d="M10.77 14.3L9.7 13.21c-.78-.78-1.17-1.16-1.32-1.64a2 2 0 0 1-.08-.67c.02-.5.3-.98.86-1.92c.43-.73.65-1.1.7-1.5a2 2 0 0 0 0-.54a4 4 0 0 0-.69-1.49L7.8 3.08c-.47-.8-.7-1.2-1.1-1.31s-.8.12-1.61.58l-1.14.64c-.46.26-.69.4-.93.68c-.24.3-.3.48-.4.83c-.63 1.97-1.22 6.7 4.47 12.4c5.69 5.68 10.42 5.11 12.4 4.49c.36-.12.54-.17.83-.41c.3-.24.43-.48.7-.94l.63-1.14c.46-.8.69-1.21.58-1.61s-.51-.63-1.32-1.1l-2.4-1.4c-.72-.41-1.08-.62-1.47-.68a2 2 0 0 0-.57 0c-.4.06-.75.28-1.47.7c-.93.57-1.4.85-1.9.87a2 2 0 0 1-.7-.08c-.47-.15-.85-.54-1.62-1.3" opacity=".2" />
    <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="m10.02 13.46l.43.43c.54.54.8.8 1.1.99a3 3 0 0 0 2.5.3c.33-.1.66-.3 1.32-.68c.33-.2.5-.3.67-.37a2 2 0 0 1 1.37 0c.18.05.35.15.69.35l1.53.9c1.16.67 1.75 1 2.01 1.53a2 2 0 0 1 .22.8c.04.59-.3 1.17-.95 2.35c-.18.31-.27.47-.46.66a2 2 0 0 1-.86.51c-1.88.64-6.7 1.38-12.5-4.43S2.03 6.18 2.67 4.3c.08-.22.11-.32.26-.54c.05-.08.19-.24.25-.31c.2-.19.35-.27.66-.45C5 2.34 5.6 2 6.18 2.04a2 2 0 0 1 .81.22c.52.27.86.85 1.53 2.01L9.4 5.8c.2.34.3.52.37.7a2 2 0 0 1 0 1.34c-.07.17-.17.35-.38.7c-.4.66-.6 1-.7 1.33a3 3 0 0 0 .32 2.47c.18.3.46.57 1 1.13" />
  </g>
</svg>


const CHECK_ICON = <svg xmlns="http://www.w3.org/2000/svg" width="1.2em" height="1.2em" viewBox="0 0 16 16">
  <path d="M0 0h16v16H0z" fill="none" />
  <path fill="currentColor" d="M10.97 4.97a.75.75 0 0 1 1.07 1.05l-3.99 4.99a.75.75 0 0 1-1.08.02L4.324 8.384a.75.75 0 1 1 1.06-1.06l2.094 2.093l3.473-4.425z" />
</svg>



const PDF_ICON = <svg xmlns="http://www.w3.org/2000/svg" height="2em" viewBox="0 0 75.32 92.604">
  <path d="M0 0h75.32v92.604H0z" fill="none" />
  <path fill="#ff2116" d="M9.564 0C4.292 0 0 4.295 0 9.567v73.47c0 5.271 4.292 9.567 9.564 9.567h56.18c5.273 0 9.564-4.295 9.564-9.567V22.623s.151-1.768-.618-3.49a9.7 9.7 0 0 0-1.892-2.736l-.009-.012l-13.938-13.67l-.023-.024S57.638 1.557 55.874.8c-2.078-.891-4.218-.797-4.218-.797l.03-.003z" color="#000" paint-order="markers fill stroke" />
  <path fill="#f5f5f5" d="M9.564 3.142h42.154s1.685.016 2.917.546a8 8 0 0 1 2.037 1.29l13.905 13.64s.838.884 1.244 1.794c.327.734.348 2.078.348 2.078l-.003.068v60.48a6.374 6.374 0 0 1-6.422 6.423H9.564a6.374 6.374 0 0 1-6.421-6.424V9.567a6.374 6.374 0 0 1 6.42-6.424z" color="#000" paint-order="markers fill stroke" />
  <path fill="#ff2116" d="M18.804 55.135c-2.162-2.162.177-5.133 6.526-8.288l3.994-1.985l1.557-3.405a134 134 0 0 0 2.838-6.79l1.283-3.386l-.884-2.506c-1.087-3.08-1.474-7.71-.785-9.374c.934-2.255 3.994-2.024 5.205.393c.946 1.888.849 5.307-.272 9.618l-.92 3.534l.81 1.375c.445.756 1.746 2.55 2.89 3.989l2.152 2.676l2.677-.35c8.503-1.11 11.416.777 11.416 3.48c0 3.413-6.677 3.695-12.284-.243c-1.262-.886-2.128-1.767-2.128-1.767s-3.513.716-5.243 1.182c-1.785.48-2.675.782-5.29 1.665c0 0-.918 1.332-1.516 2.301c-2.224 3.604-4.821 6.59-6.676 7.677c-2.077 1.217-4.254 1.3-5.35.204m3.393-1.212c1.216-.751 3.676-3.66 5.378-6.361l.69-1.093l-3.14 1.578c-4.848 2.438-7.066 4.735-5.913 6.125c.648.78 1.423.716 2.985-.25zm31.494-8.84c1.189-.833 1.016-2.51-.328-3.187c-1.045-.527-1.888-.635-4.606-.595c-1.67.114-4.354.45-4.81.553c0 0 1.476 1.02 2.13 1.394c.872.498 2.99 1.422 4.537 1.895c1.526.467 2.409.418 3.077-.06m-12.663-5.264c-.72-.756-1.943-2.334-2.719-3.507c-1.014-1.33-1.523-2.27-1.523-2.27s-.741 2.386-1.35 3.82l-1.898 4.692l-.55 1.065s2.925-.96 4.414-1.348c1.576-.412 4.776-1.041 4.776-1.041zm-4.081-16.365c.184-1.54.261-3.078-.233-3.853c-1.373-1.5-3.03-.25-2.749 3.318c.095 1.2.393 3.25.791 4.515l.725 2.299l.51-1.732c.28-.952.71-2.998.956-4.547" />
  <path fill="#2c2c2c" d="M22.482 65.148h3.51q1.682 0 2.731.323q1.048.311 1.766 1.4q.716 1.081.716 2.607q0 1.403-.582 2.41t-1.567 1.455q-.977.446-3.014.446h-1.214v5.536h-2.346zm2.345 1.817v4.943h1.165q1.558 0 2.15-.58q.602-.582.602-1.891q0-.976-.395-1.578q-.395-.613-.873-.748q-.467-.146-1.484-.146zm8.175-1.817h3.189q2.315 0 3.696.82q1.392.82 2.098 2.441q.717 1.62.717 3.592q0 2.078-.644 3.71q-.634 1.62-1.953 2.617q-1.308.997-3.738.997h-3.365zm2.346 1.88v10.416h.978q2.045 0 2.968-1.413q.925-1.422.925-3.79q0-5.213-3.893-5.213zm9.607-1.88h7.873v1.88h-5.526v4.237h4.425v1.88h-4.423v6.18h-2.35z" />
</svg>


const DOWNLOAD_ICON = <svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 16 16">
  <path d="M0 0h16v16H0z" fill="none" />
  <path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="m3.25 13.25h9m-8.5-6.5 4 3.5 4-3.5m-4-5v8.5" />
</svg>


function FilesCarousel({ files }) {
  const [embla, setEmbla] = useState(null)

  return (
    <Carousel
      slideSize="auto"
      slideGap="md"
      orientation="vertical"
      withIndicators={false}
      withControls={false}
      w={350}
      height={180}
      maw="100%"
      getEmblaApi={setEmbla}
      emblaOptions={{
        loop: false,
        dragFree: true,
        align: 'start',
      }}
      onWheel={(event) => {
        if (!embla) return
        if (event.deltaY > 0) embla.scrollNext()
        else if (event.deltaY < 0) embla.scrollPrev()
      }}
    >
      {files.map((file) => (
        <Carousel.Slide key={file.filename}>
          <div className={styles.file}>
            {PDF_ICON}
            <div className={styles.fileText}>
              <Text truncate="end">{file.filename}</Text>
              <p className={styles.fileSize}>{(file.size / (1024 * 1024)).toFixed(2)} MB</p>
            </div>
            <button type="button" className={styles.downloadBtn} aria-label={`Download ${file.filename}`}>{DOWNLOAD_ICON}</button>
          </div>
        </Carousel.Slide>
      ))}
    </Carousel>
  )
}

function ActionModal({ trigger, children }) {
  const [opened, { open, close }] = useDisclosure(false)
  const openOnSingleClick = useSingleClick(open)

  return (
    <>
      {trigger(openOnSingleClick)}

      <Modal
        opened={opened}
        onClose={close}
        centered
        withCloseButton={false}
        size="auto"
        padding={24}

        styles={{
          content: {
            backgroundColor: 'var(--card-background)',
          },

        }}
      >
        {children}
      </Modal>
    </>
  )
}

function DesktopTable() {
  const [actionsLoading, setActionsLoading] = useState(false)
  const [actions, setActions] = useState([])

  useEffect(() => {
    async function actionRequired() {
      setActionsLoading(true)
      const results = await actionRequiredAsync()
      setActions(results.items)
      setActionsLoading(false)
    }

    actionRequired()
  }, [])

  return (
    <Table tableLabels={['Name', 'Type', 'Topic / rating', 'Submitted', 'Actions']}>
      {actionsLoading ? (
        <>
          {Array.from({ length: 9 }, (_, index) => <TableSkeleton key={index} />)}
        </>
      ) : actions.length > 0 ? (
        actions.map((action, index) => (
          <ActionModal
            key={action.user.hash_id}
            trigger={(open) => (
              <ul
                className={`${styles.tableitem} ${styles.enter}`}
                style={{ '--i': index, cursor: 'pointer' }}
                onClick={open}
              >
                <HoverCard width={350} shadow="md" openDelay={250} position="top" offset={35} radius={999}>

                  <li className={styles.userInfoContainer}>
                    <HoverCard.Target>
                      <div className={styles.userIcon}>
                        {action.user.avatar_url ? <img src={action.user.avatar_url} alt={action.user.company_name} /> : action.user.company_name.charAt(0)}
                      </div>
                    </HoverCard.Target>
                    <div className={styles.userText} >
                      <Text fw={700} component="span" truncate="end" className={styles.companyName}>{action.user.company_name}</Text>
                      <Text component="span" truncate="end" className={styles.userEmail}>{action.user.email}</Text>
                    </div>
                  </li>

                  <HoverCard.Dropdown bg="var(--top-card-background)" style={{ border: '1px solid var(--border-color)' }} onClick={(e) => e.stopPropagation()}>
                    <div className={styles.dropdownContainer} >
                      <div className={styles.hoverCardUserInfo}>
                        <div className={styles.hoverCardUserIcon}>
                          {action.user.avatar_url ? <img src={action.user.avatar_url} alt={action.user.company_name} /> : action.user.company_name.charAt(0)}
                        </div>
                        <Text fw={700} component="span" truncate="end" className={styles.hoverCardCompanyName}>{action.user.company_name}</Text>
                      </div>
                      <div className={styles.hoverCardBtnsContainer}>
                        <CopyButton value={action.user.email}>
                          {({ copied, copy }) => (
                            <Tooltip
                              position="bottom"

                              label={copied ? 'Copied' : action.user.email}
                              styles={{
                                tooltip: {
                                  backgroundColor: 'var(--background-color)',
                                  border: '1px solid var(--border-color)',
                                  color: 'var(--primary-text)',
                                },
                              }}
                            >
                              <button onClick={copy} style={copied ? { color: 'var(--primary-text)' } : undefined}>{copied ? CHECK_ICON : EMAIL_ICON}</button>
                            </Tooltip>
                          )}
                        </CopyButton>
                        <CopyButton value={action.user.phone}>
                          {({ copied, copy }) => (
                            <Tooltip
                              position="bottom"
                              label={copied ? 'Copied' : (action.user.phone || 'No phone')}
                              styles={{
                                tooltip: {
                                  backgroundColor: 'var(--background-color)',
                                  border: '1px solid var(--border-color)',
                                  color: 'var(--primary-text)',
                                },
                              }}
                            >
                              <button onClick={copy} style={copied ? { color: 'var(--primary-text)' } : undefined}>{copied ? CHECK_ICON : PHONE_ICON}</button>
                            </Tooltip>
                          )}
                        </CopyButton>

                      </div>
                    </div>
                  </HoverCard.Dropdown>
                </HoverCard>

                <li>
                  <div className={`${styles.actionType} ${action.type == 'request' ? styles.request : styles.review}`}>
                    <div className={styles.circle} style={action.type == 'request' ? { backgroundColor: '#3F72AF' } : { backgroundColor: '#f0a07a' }} /> {action.type.charAt(0).toUpperCase() + action.type.slice(1)}
                  </div>
                </li>
                <li className={styles.tableDetails}>
                  {action.type == 'request' ? (
                    <div className={styles.requestDetails}>
                      <div>
                        {action.request.service_type}
                      </div>
                    </div>
                  ) : (
                    <div className={styles.reviewDetails}>
                      <div className={styles.stars}>{STAR_ICON} {action.review.stars}/5</div>
                    </div>
                  )}
                </li>
                <li className={styles.createdAt}>
                  {new Date(action.created_at).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }).replace(/(\w{3}) /, '$1, ')}
                </li>
                <li className={styles.tableActions} onClick={(e) => e.stopPropagation()}>
                  <Menu shadow="md" width={200} position="bottom" classNames={{ dropdown: styles.dropdown, item: styles.menuItem }}>
                    <Menu.Target>
                      <button className={styles.moreBtn} onClick={() => { }}>{ELLIPSIS_ICON}</button>
                    </Menu.Target>
                    <Menu.Dropdown>
                      <Menu.Item
                        color="green"
                        leftSection={
                          <svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24">
                            <path d="M0 0h24v24H0z" fill="none" />
                            <path fill="currentColor" d="m9 20.42l-6.21-6.21l2.83-2.83L9 14.77l9.88-9.89l2.83 2.83z" />
                          </svg>
                        }
                      >
                        Approve
                      </Menu.Item>
                      <Menu.Item
                        leftSection={
                          <svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24">
                            <path d="M0 0h24v24H0z" fill="none" />
                            <path fill="currentColor" d="M20 6.91L17.09 4L12 9.09L6.91 4L4 6.91L9.09 12L4 17.09L6.91 20L12 14.91L17.09 20L20 17.09L14.91 12z" />
                          </svg>
                        }
                      >
                        Decline
                      </Menu.Item>
                      <Menu.Item color="red" leftSection={DELETE_ICON}>
                        Delete User
                      </Menu.Item>
                    </Menu.Dropdown>
                  </Menu>
                </li>
              </ul>
            )}
          >
            <div className={styles.modalContainer}>
              <div className={styles.modalUserInfoContainer}>
                <div className={styles.modalUserIcon}>
                  {action.user.avatar_url ? <img src={action.user.avatar_url} alt={action.user.company_name} /> : action.user.company_name.charAt(0)}
                </div>

                <div className={styles.modalUserText}>
                  <Text  component="span" truncate="end" className={styles.companyName}>{action.user.company_name}</Text>
                  <Text component="span" truncate="end" className={styles.userEmail}>{action.user.email}</Text>
                </div>
              </div>
              <div className={styles.modelBody}>
                {action.type == 'request' && (
                  <div>

                    <FilesCarousel files={action.request.files || []} />
                    <div className={styles.actionRequesActions}>
                      <div className={styles.mainActions}>
                        <div className={styles.statusActions}>
                          {action.request.status !== 'approved' && (
                            <button type="button" className={styles.approveBtn}>
                              <svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24">
                                <path d="M0 0h24v24H0z" fill="none" />
                                <path fill="currentColor" d="m9 20.42l-6.21-6.21l2.83-2.83L9 14.77l9.88-9.89l2.83 2.83z" />
                              </svg>
                              Approve
                            </button>
                          )}
                          {action.request.status !== 'rejected' && (
                            <button type="button" className={styles.declineBtn}>
                              <svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24">
                                <path d="M0 0h24v24H0z" fill="none" />
                                <path fill="currentColor" d="M20 6.91L17.09 4L12 9.09L6.91 4L4 6.91L9.09 12L4 17.09L6.91 20L12 14.91L17.09 20L20 17.09L14.91 12z" />
                              </svg>
                              Decline
                            </button>
                          )}
                        </div>
                        <button type="button" className={styles.downloadAllBtn}>
                          {DOWNLOAD_ICON}
                          Download all
                          ({action.request.files.length})
                        </button>
                      </div>
                      <button className={styles.requestDeleteBtn}>Delete request</button>
                    </div>
                  </div>
                )}
                {action.type == 'review' && (
                  <div>
                    <div className={styles.actionReviewContainer}>
                      <div className={styles.reviewModalHeader}>
                        <div className={styles.stars}>
                          {STAR_ICON} {action.review.stars}/5
                        </div>
                        <span className={action.review.is_published ? styles.publishedBadge : styles.unpublishedBadge}>
                          {action.review.is_published ? 'Published' : 'Unpublished'}
                        </span>
                      </div>
                      <p className={styles.reviewModalText}>{action.review.review_text}</p>
                    </div>
                    <div className={styles.actionRequesActions}>
                      <div className={styles.mainActions}>
                        <div className={styles.statusActions}>
                          {!action.review.is_published ? (
                            <button type="button" className={styles.approveBtn}>
                              <svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24">
                                <path d="M0 0h24v24H0z" fill="none" />
                                <path fill="currentColor" d="m9 20.42l-6.21-6.21l2.83-2.83L9 14.77l9.88-9.89l2.83 2.83z" />
                              </svg>
                              Publish
                            </button>
                          ) : (
                            <button type="button" className={styles.declineBtn}>
                              <svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24">
                                <path d="M0 0h24v24H0z" fill="none" />
                                <path fill="currentColor" d="M20 6.91L17.09 4L12 9.09L6.91 4L4 6.91L9.09 12L4 17.09L6.91 20L12 14.91L17.09 20L20 17.09L14.91 12z" />
                              </svg>
                              Unpublish
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>

            </div>
          </ActionModal>
        ))
      ) : (
        <div className={styles.tableEmptyStateContainer}>
          {EMPTY_STATE_ICON}
          <div className={styles.emptyStateText}>
            <p className={styles.emptyStateMainText}>You’re all caught up</p>
            <p className={styles.emptyStateSubText}>No pending actions</p>
          </div>
        </div>
      )}
    </Table>
  )
}

export default DesktopTable
