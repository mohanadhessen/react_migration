import { useEffect, useState } from 'react'
import { Menu, HoverCard, CopyButton, Modal } from '@mantine/core'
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


const COPY_ICON = (
  <svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24">
    <path d="M0 0h24v24H0z" fill="none" />
    <path fill="currentColor" d="M20 2H10c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h10c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2m0 12H10V4h10z" />
    <path fill="currentColor" d="M14 20H4V10h2V8H4c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h10c1.1 0 2-.9 2-2v-2h-2z" />
  </svg>
)

const COPY_CHECK_ICON = (
  <svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24">
    <path d="M0 0h24v24H0z" fill="none" />
    <path fill="currentColor" d="M8.5 18A2.5 2.5 0 0 1 6 15.5V8H4c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h10c1.1 0 2-.9 2-2v-2z" />
    <path fill="currentColor" d="M20 2H10c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h10c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2m-1.29 5.71L14 12.42l-2.71-2.71l-1-1L11.7 7.3l1 1l1.29 1.29l3.29-3.29l1-1l1.41 1.41l-1 1Z" />
  </svg>
)

const EMAIL_ICON = (
  <svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 32 32">
    <path d="M0 0h32v32H0z" fill="none" />
    <path fill="currentColor" d="M28 6H4a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h24a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2m-2.2 2L16 14.78L6.2 8ZM4 24V8.91l11.43 7.91a1 1 0 0 0 1.14 0L28 8.91V24Z" />
  </svg>
)

const PHONE_ICON = (
  <svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24">
    <path d="M0 0h24v24H0z" fill="none" />
    <path fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10.554 6.24L7.171 2.335c-.39-.45-1.105-.448-1.558.006L2.831 5.128c-.828.829-1.065 2.06-.586 3.047a29.2 29.2 0 0 0 13.561 13.58c.986.479 2.216.242 3.044-.587l2.808-2.813c.455-.455.456-1.174.002-1.564l-3.92-3.365c-.41-.352-1.047-.306-1.458.106l-1.364 1.366a.46.46 0 0 1-.553.088a14.56 14.56 0 0 1-5.36-5.367a.46.46 0 0 1 .088-.554l1.36-1.361c.412-.414.457-1.054.101-1.465" />
  </svg>
)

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
              <p>{file.filename}</p>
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
                <HoverCard width={280} shadow="md" openDelay={350} position="left">
                  <HoverCard.Target>
                    <li className={styles.userInfoContainer}>
                      <div className={styles.userIcon}>
                        {action.user.avatar_url ? <img src={action.user.avatar_url} alt={action.user.company_name} /> : action.user.company_name.charAt(0)}
                      </div>

                      <div className={styles.userText}>
                        <span className={styles.companyName}>{action.user.company_name}</span>
                        <span className={styles.userEmail}>{action.user.email}</span>
                      </div>
                    </li>
                  </HoverCard.Target>
                  <HoverCard.Dropdown
                    bg="var(--top-card-background)"
                    style={{ border: '1px solid var(--border-color)' }}
                    onClick={(e) => e.stopPropagation()}
                  >
                    <div className={styles.dropdownContainer}>
                      <div className={styles.dropdownUserInfoContainer}>
                        <div className={styles.dropdownUserInfoItem}>
                          <p className={styles.email}>{EMAIL_ICON}{action.user.email}</p>
                          <CopyButton value={action.user.email}>
                            {({ copied, copy }) => (
                              <button type="button" onClick={copy} className={styles.copyBtn} style={{ color: copied ? 'green' : '' }}>
                                {copied ? COPY_CHECK_ICON : COPY_ICON}
                              </button>
                            )}
                          </CopyButton>
                        </div>

                        <div className={styles.dropdownUserInfoItem}>
                          <p className={styles.phone}><span>{PHONE_ICON}</span> +965 5555 0133</p>
                          <CopyButton value="+965 5555 0133">
                            {({ copied, copy }) => (
                              <button type="button" onClick={copy} className={styles.copyBtn} style={{ color: copied ? 'green' : '' }}>
                                {copied ? COPY_CHECK_ICON : COPY_ICON}
                              </button>
                            )}
                          </CopyButton>
                        </div>
                      </div>
                      <div className={styles.divider} />
                      <div className={styles.userItemContainer}>
                        <p>Plan</p>
                        <p>pro</p>
                      </div>
                      <div className={styles.userItemContainer}>
                        <p>Member since</p>
                        <p>Apr 2026</p>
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
                  <Menu shadow="md" width={200} position="bottom-end" classNames={{ dropdown: styles.dropdown, item: styles.menuItem }}>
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
                  <span className={styles.companyName}>{action.user.company_name}</span>
                  <span className={styles.userEmail}>{action.user.email}</span>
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
