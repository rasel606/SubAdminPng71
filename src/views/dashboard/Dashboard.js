// // import React from 'react'
// // import classNames from 'classnames'

// // import {
// //   CAvatar,
// //   CButton,
// //   CButtonGroup,
// //   CCard,
// //   CCardBody,
// //   CCardFooter,
// //   CCardHeader,
// //   CCol,
// //   CProgress,
// //   CRow,
// //   CTable,
// //   CTableBody,
// //   CTableDataCell,
// //   CTableHead,
// //   CTableHeaderCell,
// //   CTableRow,
// // } from '@coreui/react'
// // import CIcon from '@coreui/icons-react'
// // import {
// //   cibCcAmex,
// //   cibCcApplePay,
// //   cibCcMastercard,
// //   cibCcPaypal,
// //   cibCcStripe,
// //   cibCcVisa,
// //   cibGoogle,
// //   cibFacebook,
// //   cibLinkedin,
// //   cifBr,
// //   cifEs,
// //   cifFr,
// //   cifIn,
// //   cifPl,
// //   cifUs,
// //   cibTwitter,
// //   cilCloudDownload,
// //   cilPeople,
// //   cilUser,
// //   cilUserFemale,
// //   cilCash,
// // } from '@coreui/icons'

// // import avatar1 from 'src/assets/images/avatars/1.jpg'
// // import avatar2 from 'src/assets/images/avatars/2.jpg'
// // import avatar3 from 'src/assets/images/avatars/3.jpg'
// // import avatar4 from 'src/assets/images/avatars/4.jpg'
// // import avatar5 from 'src/assets/images/avatars/5.jpg'
// // import avatar6 from 'src/assets/images/avatars/6.jpg'

// // import WidgetsBrand from '../widgets/WidgetsBrand'
// // import WidgetsDropdown from '../widgets/WidgetsDropdown'
// // import MainChart from './MainChart'

// // const Dashboard = () => {
// //   const progressExample = [
// //     { title: 'Total Users', value: 'user.totalUsers', percent: "{(ThisMonth - LastMonth)/LastMonth}*100", color: 'success' },
// //     { title: 'Total Online', value: 'user.totalOnline', percent: "{(ThisMonth - LastMonth)/LastMonth}*100", color: 'info' },
// //     { title: 'Total Deposit', value: 'user.totalDeposit', percent: "{(ThisMonth - LastMonth)/LastMonth}*100", color: 'warning' },
// //     { title: 'Total Withdraw', value: 'user.totalWithdraw', percent: "{(ThisMonth - LastMonth)/LastMonth}*100", color: 'danger' },
// //     { title: 'Total Balance', value: 'user.totalBalance', percent: "{(ThisMonth - LastMonth)/LastMonth}*100", color: 'primary' },
// //     // { title: 'Total Betting', value: 'Average Rate', percent: 40.15, color: 'primary' },
// //     // { title: 'Total Turnover', value: 'Average Rate', percent: 40.15, color: 'primary' },
// //   ]

// //   const progressGroupExample1 = [
// //     { title: 'Monday', value1: 34, value2: 78 },
// //     { title: 'Tuesday', value1: 56, value2: 94 },
// //     { title: 'Wednesday', value1: 12, value2: 67 },
// //     { title: 'Thursday', value1: 43, value2: 91 },
// //     { title: 'Friday', value1: 22, value2: 73 },
// //     { title: 'Saturday', value1: 53, value2: 82 },
// //     { title: 'Sunday', value1: 9, value2: 69 },
// //   ]

// //   const progressGroupExample2 = [
// //     { title: 'Total Withdraw', icon: cilCash, value: "ThisMonthWithdrawal - LastMonthWithdrawal" },
// //     { title: 'Total Deposit', icon: cilUserFemale, value: "ThisMonthWithdrawal - LastMonthWithdrawal" },
// //   ]

// //   const progressGroupExample3 = [
// //     { title: 'Total ProfitLoss', icon: cibGoogle, percent: "{(ThisMonth - LastMonth)/LastMonth}*100", value: 'Total Deposit' },
// //     { title: 'Total Bet', icon: cibFacebook, percent: "{(ThisMonth - LastMonth)/LastMonth}*100", value: 'user.totalBet' },
// //     { title: 'Total userBonus', icon: cibTwitter, percent: "{(ThisMonth - LastMonth)/LastMonth}*100", value: 'user.totalUserBonus' },
// //     { title: 'Total userReffaralBonus', icon: cibLinkedin, percent: "{(ThisMonth - LastMonth)/LastMonth}*100", value: 'user.totalUserReffaralBonus' },
// //   ]

// //   const tableExample = [
// //     {
// //       avatar: { src: avatar1, status: 'success' },
// //       user: {
// //         name: 'Yiorgos Avraamu',
// //         new: true,
// //         registered: 'Jan 1, 2023',
// //       },
// //       country: { name: 'USA', flag: cifUs },
// //       usage: {
// //         value: 50,
// //         period: 'Jun 11, 2023 - Jul 10, 2023',
// //         color: 'success',
// //       },
// //       payment: { name: 'Mastercard', icon: cibCcMastercard },
// //       activity: '10 sec ago',
// //     },
// //     {
// //       avatar: { src: avatar2, status: 'danger' },
// //       user: {
// //         name: 'Avram Tarasios',
// //         new: false,
// //         registered: 'Jan 1, 2023',
// //       },
// //       country: { name: 'Brazil', flag: cifBr },
// //       usage: {
// //         value: 22,
// //         period: 'Jun 11, 2023 - Jul 10, 2023',
// //         color: 'info',
// //       },
// //       payment: { name: 'Visa', icon: cibCcVisa },
// //       activity: '5 minutes ago',
// //     },
// //     {
// //       avatar: { src: avatar3, status: 'warning' },
// //       user: { name: 'Quintin Ed', new: true, registered: 'Jan 1, 2023' },
// //       country: { name: 'India', flag: cifIn },
// //       usage: {
// //         value: 74,
// //         period: 'Jun 11, 2023 - Jul 10, 2023',
// //         color: 'warning',
// //       },
// //       payment: { name: 'Stripe', icon: cibCcStripe },
// //       activity: '1 hour ago',
// //     },
// //     {
// //       avatar: { src: avatar4, status: 'secondary' },
// //       user: { name: 'Enéas Kwadwo', new: true, registered: 'Jan 1, 2023' },
// //       country: { name: 'France', flag: cifFr },
// //       usage: {
// //         value: 98,
// //         period: 'Jun 11, 2023 - Jul 10, 2023',
// //         color: 'danger',
// //       },
// //       payment: { name: 'PayPal', icon: cibCcPaypal },
// //       activity: 'Last month',
// //     },
// //     {
// //       avatar: { src: avatar5, status: 'success' },
// //       user: {
// //         name: 'Agapetus Tadeáš',
// //         new: true,
// //         registered: 'Jan 1, 2023',
// //       },
// //       country: { name: 'Spain', flag: cifEs },
// //       usage: {
// //         value: 22,
// //         period: 'Jun 11, 2023 - Jul 10, 2023',
// //         color: 'primary',
// //       },
// //       payment: { name: 'Google Wallet', icon: cibCcApplePay },
// //       activity: 'Last week',
// //     },
// //     {
// //       avatar: { src: avatar6, status: 'danger' },
// //       user: {
// //         name: 'Friderik Dávid',
// //         new: true,
// //         registered: 'Jan 1, 2023',
// //       },
// //       country: { name: 'Poland', flag: cifPl },
// //       usage: {
// //         value: 43,
// //         period: 'Jun 11, 2023 - Jul 10, 2023',
// //         color: 'success',
// //       },
// //       payment: { name: 'Amex', icon: cibCcAmex },
// //       activity: 'Last week',
// //     },
// //   ]

// //   return (
// //     <>
// //       <WidgetsDropdown className="mb-4" />
// //       <CCard className="mb-4">
// //         <CCardBody>
// //           <CRow>
// //             <CCol sm={5}>
// //               <h4 id="traffic" className="card-title mb-0">
// //                 Traffic
// //               </h4>
// //               <div className="small text-body-secondary">January - July 2023</div>
// //             </CCol>
// //             <CCol sm={7} className="d-none d-md-block">
// //               <CButton color="primary" className="float-end">
// //                 <CIcon icon={cilCloudDownload} />
// //               </CButton>
// //               <CButtonGroup className="float-end me-3">
// //                 {['Day', 'Month', 'Year'].map((value) => (
// //                   <CButton
// //                     color="outline-secondary"
// //                     key={value}
// //                     className="mx-0"
// //                     active={value === 'Month'}
// //                   >
// //                     {value}
// //                   </CButton>
// //                 ))}
// //               </CButtonGroup>
// //             </CCol>
// //           </CRow>
// //           <MainChart />
// //         </CCardBody>
// //         <CCardFooter>
// //           <CRow
// //             xs={{ cols: 1, gutter: 4 }}
// //             sm={{ cols: 2 }}
// //             lg={{ cols: 4 }}
// //             xl={{ cols: 5 }}
// //             className="mb-2 text-center"
// //           >
// //             {progressExample.map((item, index, items) => (
// //               <CCol
// //                 className={classNames({
// //                   'd-none d-xl-block': index + 1 === items.length,
// //                 })}
// //                 key={index}
// //               >
// //                 <div className="text-body-secondary">{item.title}</div>
// //                 <div className="fw-semibold text-truncate">
// //                   {item.value} ({item.percent}%)
// //                 </div>
// //                 <CProgress thin className="mt-2" color={item.color} value={item.percent} />
// //               </CCol>
// //             ))}
// //           </CRow>
// //         </CCardFooter>
// //       </CCard>
// //       <WidgetsBrand className="mb-4" withCharts />
// //       <CRow>
// //         <CCol xs>
// //           <CCard className="mb-4">
// //             <CCardHeader>Traffic {' & '} Sales</CCardHeader>
// //             <CCardBody>
// //               <CRow>
// //                 <CCol xs={12} md={6} xl={6}>
// //                   <CRow>
// //                     <CCol xs={6}>
// //                       <div className="border-start border-start-4 border-start-info py-1 px-3">
// //                         <div className="text-body-secondary text-truncate small">New Clients</div>
// //                         <div className="fs-5 fw-semibold">9,123</div>
// //                       </div>
// //                     </CCol>
// //                     <CCol xs={6}>
// //                       <div className="border-start border-start-4 border-start-danger py-1 px-3 mb-3">
// //                         <div className="text-body-secondary text-truncate small">
// //                           Recurring Clients
// //                         </div>
// //                         <div className="fs-5 fw-semibold">22,643</div>
// //                       </div>
// //                     </CCol>
// //                   </CRow>
// //                   <hr className="mt-0" />
// //                   {progressGroupExample1.map((item, index) => (
// //                     <div className="progress-group mb-4" key={index}>
// //                       <div className="progress-group-prepend">
// //                         <span className="text-body-secondary small">{item.title}</span>
// //                       </div>
// //                       <div className="progress-group-bars">
// //                         <CProgress thin color="info" value={item.value1} />
// //                         <CProgress thin color="danger" value={item.value2} />
// //                       </div>
// //                     </div>
// //                   ))}
// //                 </CCol>
// //                 <CCol xs={12} md={6} xl={6}>
// //                   <CRow>
// //                     <CCol xs={6}>
// //                       <div className="border-start border-start-4 border-start-warning py-1 px-3 mb-3">
// //                         <div className="text-body-secondary text-truncate small">Pageviews</div>
// //                         <div className="fs-5 fw-semibold">78,623</div>
// //                       </div>
// //                     </CCol>
// //                     <CCol xs={6}>
// //                       <div className="border-start border-start-4 border-start-success py-1 px-3 mb-3">
// //                         <div className="text-body-secondary text-truncate small">Organic</div>
// //                         <div className="fs-5 fw-semibold">49,123</div>
// //                       </div>
// //                     </CCol>
// //                   </CRow>

// //                   <hr className="mt-0" />

// //                   {progressGroupExample2.map((item, index) => (
// //                     <div className="progress-group mb-4" key={index}>
// //                       <div className="progress-group-header">
// //                         <CIcon className="me-2" icon={item.icon} size="lg" />
// //                         <span>{item.title}</span>
// //                         <span className="ms-auto fw-semibold">{item.value}%</span>
// //                       </div>
// //                       <div className="progress-group-bars">
// //                         <CProgress thin color="warning" value={item.value} />
// //                       </div>
// //                     </div>
// //                   ))}

// //                   <div className="mb-5"></div>

// //                   {progressGroupExample3.map((item, index) => (
// //                     <div className="progress-group" key={index}>
// //                       <div className="progress-group-header">
// //                         <CIcon className="me-2" icon={item.icon} size="lg" />
// //                         <span>{item.title}</span>
// //                         <span className="ms-auto fw-semibold">
// //                           {item.value}{' '}
// //                           <span className="text-body-secondary small">({item.percent}%)</span>
// //                         </span>
// //                       </div>
// //                       <div className="progress-group-bars">
// //                         <CProgress thin color="success" value={item.percent} />
// //                       </div>
// //                     </div>
// //                   ))}
// //                 </CCol>
// //               </CRow>

// //               <br />

// //               <CTable align="middle" className="mb-0 border" hover responsive>
// //                 <CTableHead className="text-nowrap">
// //                   <CTableRow>
// //                     <CTableHeaderCell className="bg-body-tertiary text-center">
// //                       <CIcon icon={cilPeople} />
// //                     </CTableHeaderCell>
// //                     <CTableHeaderCell className="bg-body-tertiary">User</CTableHeaderCell>
// //                     <CTableHeaderCell className="bg-body-tertiary text-center">
// //                       Country
// //                     </CTableHeaderCell>
// //                     <CTableHeaderCell className="bg-body-tertiary">Usage</CTableHeaderCell>
// //                     <CTableHeaderCell className="bg-body-tertiary text-center">
// //                       Payment Method
// //                     </CTableHeaderCell>
// //                     <CTableHeaderCell className="bg-body-tertiary">Activity</CTableHeaderCell>
// //                   </CTableRow>
// //                 </CTableHead>
// //                 <CTableBody>
// //                   {tableExample.map((item, index) => (
// //                     <CTableRow v-for="item in tableItems" key={index}>
// //                       <CTableDataCell className="text-center">
// //                         <CAvatar size="md" src={item.avatar.src} status={item.avatar.status} />
// //                       </CTableDataCell>
// //                       <CTableDataCell>
// //                         <div>{item.user.name}</div>
// //                         <div className="small text-body-secondary text-nowrap">
// //                           <span>{item.user.new ? 'New' : 'Recurring'}</span> | Registered:{' '}
// //                           {item.user.registered}
// //                         </div>
// //                       </CTableDataCell>
// //                       <CTableDataCell className="text-center">
// //                         <CIcon size="xl" icon={item.country.flag} title={item.country.name} />
// //                       </CTableDataCell>
// //                       <CTableDataCell>
// //                         <div className="d-flex justify-content-between text-nowrap">
// //                           <div className="fw-semibold">{item.usage.value}%</div>
// //                           <div className="ms-3">
// //                             <small className="text-body-secondary">{item.usage.period}</small>
// //                           </div>
// //                         </div>
// //                         <CProgress thin color={item.usage.color} value={item.usage.value} />
// //                       </CTableDataCell>
// //                       <CTableDataCell className="text-center">
// //                         <CIcon size="xl" icon={item.payment.icon} />
// //                       </CTableDataCell>
// //                       <CTableDataCell>
// //                         <div className="small text-body-secondary text-nowrap">Last login</div>
// //                         <div className="fw-semibold text-nowrap">{item.activity}</div>
// //                       </CTableDataCell>
// //                     </CTableRow>
// //                   ))}
// //                 </CTableBody>
// //               </CTable>
// //             </CCardBody>
// //           </CCard>
// //         </CCol>
// //       </CRow>
// //     </>
// //   )
// // }

// // export default Dashboard

// import React, { useEffect, useState } from 'react'
// import classNames from 'classnames'
// import {
//   CAvatar,
//   CButton,
//   CButtonGroup,
//   CCard,
//   CCardBody,
//   CCardFooter,
//   CCardHeader,
//   CCol,
//   CProgress,
//   CRow,
//   CTable,
//   CTableBody,
//   CTableDataCell,
//   CTableHead,
//   CTableHeaderCell,
//   CTableRow,
// } from '@coreui/react'
// import CIcon from '@coreui/icons-react'
// import { cilCloudDownload, cilPeople, cilCash, cilUserFemale, cilChart } from '@coreui/icons'

// import WidgetsBrand from '../widgets/WidgetsBrand'
// import WidgetsDropdown from '../widgets/WidgetsDropdown'
// import MainChart from './MainChart'
// import { dashBoardService } from '../../service/dashBoardService'

// const Dashboard = () => {
//   const [stats, setStats] = useState(null)
//   const [loading, setLoading] = useState(true)

//   useEffect(() => {
//     const fetchDashboardData = async () => {
//       try {
//         const data = await dashBoardService.dashboardStats()
//         console.log('Dashboard Stats:', data)
//         setStats(data)
//       } catch (err) {
//         console.error('Dashboard fetch failed:', err)
//       } finally {
//         setLoading(false)
//       }
//     }
//     fetchDashboardData()
//   }, [])

//   if (loading) return <div>Loading dashboard...</div>
//   if (!stats) return <div>Failed to load stats</div>

//   const progressExample = [
//     { title: 'Total Users', value: stats.totalUsers, percent: stats.growth.userGrowth, color: 'success' },
//     { title: 'Online Users', value: stats.onlineUsers, percent: 0, color: 'info' },
//     { title: 'Total Deposit', value: stats.totalDeposit, percent: stats.growth.depositGrowth, color: 'warning' },
//     { title: 'Total Withdraw', value: stats.totalWithdraw, percent: stats.growth.withdrawGrowth, color: 'danger' },
//     { title: 'Total Balance', value: stats.totalBalance, percent: 0, color: 'primary' },
//     { title: 'This Month Betting', value: stats.thisMonthBetting, percent: stats.growth.bettingGrowth, color: 'info' },
//   ]

//   const progressGroupExample2 = [
//     { title: 'This Month Deposit', icon: cilCash, value: stats.thisMonthDeposits },
//     { title: 'Last Month Deposit', icon: cilCash, value: stats.lastMonthDeposits },
//     { title: 'This Month Withdraw', icon: cilUserFemale, value: stats.thisMonthWithdraws },
//     { title: 'Last Month Withdraw', icon: cilUserFemale, value: stats.lastMonthWithdraws },
//     { title: 'This Month New Users', icon: cilPeople, value: stats.thisMonthNewUsers },
//     { title: 'Last Month New Users', icon: cilPeople, value: stats.lastMonthNewUsers },
//     { title: 'This Month Betting', icon: cilChart, value: stats.thisMonthBetting },
//     { title: 'Last Month Betting', icon: cilChart, value: stats.lastMonthBetting },
//   ]

//   return (
//     <>
//       {/* Top KPI Widgets */}
//       <WidgetsDropdown className="mb-4" stats={stats.growth}         loading={loading} />

//       {/* Main Stats Card */}
//       <CCard className="mb-4">
//         <CCardBody>
//           <CRow>
//             <CCol sm={5}>
//               <h4 className="card-title mb-0">Platform Statistics</h4>
//               <div className="small text-body-secondary">{new Date().toLocaleDateString()}</div>
//             </CCol>
//             <CCol sm={7} className="d-none d-md-block">
//               <CButton color="primary" className="float-end">
//                 <CIcon icon={cilCloudDownload} />
//               </CButton>
//               <CButtonGroup className="float-end me-3">
//                 {['Day', 'Month', 'Year'].map((value) => (
//                   <CButton
//                     color="outline-secondary"
//                     key={value}
//                     className="mx-0"
//                     active={value === 'Month'}
//                   >
//                     {value}
//                   </CButton>
//                 ))}
//               </CButtonGroup>
//             </CCol>
//           </CRow>

//           {/* Main Chart */}
//           <MainChart stats={stats} />
//         </CCardBody>
//         <CCardFooter>
//           <CRow xs={{ cols: 1, gutter: 4 }} sm={{ cols: 2 }} lg={{ cols: 3 }} xl={{ cols: 6 }}>
//             {progressExample.map((item, index) => (
//               <CCol key={index}>
//                 <div className="text-body-secondary">{item.title}</div>
//                 <div className="fw-semibold">
//                   {item.value.toLocaleString()} ({item.percent}%)
//                 </div>
//                 <CProgress thin className="mt-2" color={item.color} value={parseFloat(item.percent)} />
//               </CCol>
//             ))}
//           </CRow>
//         </CCardFooter>
//       </CCard>

//       {/* Brand Widgets */}
//       <WidgetsBrand className="mb-4" withCharts stats={stats} />

//       {/* Detailed Monthly Breakdown */}
//       <CRow>
//         <CCol xs>
//           <CCard className="mb-4">
//             <CCardHeader>Monthly Breakdown</CCardHeader>
//             <CCardBody>
//               {progressGroupExample2.map((item, index) => (
//                 <div className="progress-group mb-4" key={index}>
//                   <div className="progress-group-header">
//                     <CIcon className="me-2" icon={item.icon} size="lg" />
//                     <span>{item.title}</span>
//                     <span className="ms-auto fw-semibold">{item.value.toLocaleString()}</span>
//                   </div>
//                   <div className="progress-group-bars">
//                     <CProgress thin color="warning" value={item.value} />
//                   </div>
//                 </div>
//               ))}
//             </CCardBody>
//           </CCard>
//         </CCol>
//       </CRow>
//     </>
//   )
// }

// export default Dashboard



import React, { useCallback, useEffect, useMemo, useState } from 'react'
import {
  CBadge,
  CButton,
  CButtonGroup,
  CCard,
  CCardBody,
  CCardFooter,
  CCardHeader,
  CCol,
  CListGroup,
  CListGroupItem,
  CModal,
  CModalBody,
  CModalFooter,
  CModalHeader,
  CModalTitle,
  CProgress,
  CRow,
  CSpinner,
  CTable,
  CTableBody,
  CTableDataCell,
  CTableHead,
  CTableHeaderCell,
  CTableRow,
} from '@coreui/react'
import { CChartBar, CChartDoughnut } from '@coreui/react-chartjs'
import CIcon from '@coreui/icons-react'
import {
  cilArrowBottom,
  cilArrowCircleBottom,
  cilArrowCircleTop,
  cilArrowTop,
  cilBell,
  cilBolt,
  cilChart,
  cilClock,
  cilExternalLink,
  cilGraph,
  cilGroup,
  cilLayers,
  cilLoopCircular,
  cilMoney,
  cilPeople,
  cilShieldAlt,
  cilSpeedometer,
  cilStar,
  cilUser,
  cilWallet,
} from '@coreui/icons'
import { Link } from 'react-router-dom'

import MainChart from './MainChart'
import { useToast } from '../../context/ToastContext'
import { dashBoardService } from '../../service/dashBoardService'
import { SubAdminServices } from '../../service/SubAdminServices'

const currencyFormatter = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  maximumFractionDigits: 0,
})

const numberFormatter = new Intl.NumberFormat('en-US')

const toNumber = (value) => {
  const parsed = Number(value)
  return Number.isFinite(parsed) ? parsed : 0
}

const formatCurrency = (value) => currencyFormatter.format(toNumber(value))
const formatNumber = (value) => numberFormatter.format(toNumber(value))

const growthColor = (value) => (toNumber(value) >= 0 ? 'success' : 'danger')

const formatGrowth = (value) => {
  const parsed = toNumber(value)
  return `${parsed >= 0 ? '+' : ''}${parsed.toFixed(2)}%`
}

const formatDateTime = (value) => {
  if (!value) {
    return '—'
  }

  const date = new Date(value)
  if (Number.isNaN(date.getTime())) {
    return '—'
  }

  return date.toLocaleString()
}

const getEntityName = (entity) => {
  return entity?.username || entity?.fullName || entity?.name || entity?.userId || 'Unknown'
}

const getEntityEmail = (entity) => {
  return entity?.email || entity?.mobile || entity?.phone || 'No contact info'
}

const getTransactionRejectionReason = (transaction) => {
  if (!transaction) {
    return ''
  }

  const possibleReason =
    transaction.rejectionReason ||
    transaction.reason ||
    transaction.rejectReason ||
    transaction.rejectedReason ||
    transaction?.meta?.reason ||
    transaction?.metadata?.reason ||
    ''

  return typeof possibleReason === 'string' ? possibleReason.trim() : ''
}

const REASON_PREVIEW_LENGTH = 48

const getReasonPreview = (reason) => {
  if (!reason) {
    return ''
  }

  return reason.length > REASON_PREVIEW_LENGTH
    ? `${reason.slice(0, REASON_PREVIEW_LENGTH)}…`
    : reason
}

const buildActivityFeed = (recentActivity = {}) => {
  const transactions = (recentActivity.transactions || []).map((transaction) => ({
    id: transaction._id || transaction.transactionID || `tx-${transaction.createdAt}`,
    type: transaction.type === 1 ? 'Withdrawal request' : 'Deposit request',
    icon: transaction.type === 1 ? cilArrowCircleTop : cilArrowCircleBottom,
    color: transaction.type === 1 ? 'danger' : 'success',
    title: `${getEntityName(transaction.user)} • ${formatCurrency(transaction.amount || transaction.base_amount)}`,
    subtitle: getEntityEmail(transaction.user),
    timestamp: transaction.createdAt,
  }))

  const newUsers = (recentActivity.newUsers || []).map((user) => ({
    id: user._id || user.userId || `user-${user.createdAt}`,
    type: 'New user joined',
    icon: cilPeople,
    color: 'info',
    title: getEntityName(user),
    subtitle: getEntityEmail(user),
    timestamp: user.createdAt,
  }))

  const recentLogins = (recentActivity.recentLogins || []).map((user) => ({
    id: user._id || user.userId || `login-${user.lastLogin}`,
    type: 'Recent login',
    icon: cilBolt,
    color: 'warning',
    title: getEntityName(user),
    subtitle: user.lastLogin ? `Logged in ${formatDateTime(user.lastLogin)}` : 'Login time unavailable',
    timestamp: user.lastLogin,
  }))

  return [...transactions, ...newUsers, ...recentLogins]
    .filter((item) => item.timestamp)
    .sort((first, second) => new Date(second.timestamp) - new Date(first.timestamp))
    .slice(0, 10)
}

const SummaryMetricCard = ({ title, value, growth, icon, color, subtitle }) => (
  <CCard className="h-100 border-0 shadow-sm">
    <CCardBody>
      <div className="d-flex justify-content-between align-items-start mb-3">
        <div>
          <div className="text-body-secondary text-uppercase small fw-semibold">{title}</div>
          <div className="fs-4 fw-bold mt-2">{value}</div>
        </div>
        <div
          className={`bg-${color} bg-opacity-10 text-${color} rounded-circle d-flex align-items-center justify-content-center`}
          style={{ width: '3rem', height: '3rem' }}
        >
          <CIcon icon={icon} size="xl" />
        </div>
      </div>
      {typeof growth !== 'undefined' && (
        <div className={`small fw-semibold text-${growthColor(growth)} mb-2`}>
          {formatGrowth(growth)} vs last month
        </div>
      )}
      {subtitle && <div className="small text-body-secondary">{subtitle}</div>}
    </CCardBody>
  </CCard>
)

const TeamTable = ({ title, badgeColor, items, emptyText }) => (
  <CCard className="h-100 border-0 shadow-sm">
    <CCardHeader className="bg-body d-flex justify-content-between align-items-center">
      <div className="fw-semibold">{title}</div>
      <CBadge color={badgeColor}>{items.length}</CBadge>
    </CCardHeader>
    <CCardBody className="p-0">
      {items.length === 0 ? (
        <div className="text-center text-body-secondary py-4">{emptyText}</div>
      ) : (
        <CTable align="middle" hover responsive className="mb-0">
          <CTableHead>
            <CTableRow>
              <CTableHeaderCell>Name</CTableHeaderCell>
              <CTableHeaderCell>Contact</CTableHeaderCell>
              <CTableHeaderCell>Status</CTableHeaderCell>
            </CTableRow>
          </CTableHead>
          <CTableBody>
            {items.map((item) => (
              <CTableRow key={item._id || item.userId || item.email}>
                <CTableDataCell>
                  <div className="fw-semibold">{getEntityName(item)}</div>
                  <div className="small text-body-secondary">{item.userId || item.referralCode || '—'}</div>
                </CTableDataCell>
                <CTableDataCell>{getEntityEmail(item)}</CTableDataCell>
                <CTableDataCell>
                  <CBadge color={item.status === 'inactive' || item.status === false ? 'danger' : 'success'}>
                    {String(item.status ?? 'active')}
                  </CBadge>
                </CTableDataCell>
              </CTableRow>
            ))}
          </CTableBody>
        </CTable>
      )}
    </CCardBody>
  </CCard>
)

const Dashboard = () => {
  const [dashboard, setDashboard] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [activeQueue, setActiveQueue] = useState('deposits')
  const [lastUpdated, setLastUpdated] = useState(null)
  const [actionLoading, setActionLoading] = useState({})
  const [pendingConfirmation, setPendingConfirmation] = useState(null)
  const [rejectionReason, setRejectionReason] = useState('')
  const [rejectionReasonError, setRejectionReasonError] = useState('')
  const { addToast } = useToast()

  const loadDashboard = useCallback(async ({ silent = false } = {}) => {
    if (!silent) {
      setLoading(true)
    }

    setError('')

    try {
      const response = await dashBoardService.getDashboardBundle()
      setDashboard(response)
      setLastUpdated(new Date())
    } catch (err) {
      console.error('Dashboard fetch failed:', err)
      setError(err.message || 'Failed to load dashboard data.')
    } finally {
      if (!silent) {
        setLoading(false)
      }
    }
  }, [])

  useEffect(() => {
    loadDashboard()
  }, [loadDashboard])

  useEffect(() => {
    const refreshInterval = window.setInterval(() => {
      loadDashboard({ silent: true })
    }, 60000)

    return () => window.clearInterval(refreshInterval)
  }, [loadDashboard])

  const stats = dashboard?.stats || {}
  const pendingDeposits = dashboard?.pendingDeposits || []
  const pendingWithdrawals = dashboard?.pendingWithdrawals || []
  const users = dashboard?.users || []
  const agents = dashboard?.agents || []
  const subagents = dashboard?.subagents || []
  const affiliates = dashboard?.affiliates || []
  const recentActivity = dashboard?.recentActivity || {}
  const platformHealth = dashboard?.platformHealth || {}

  const queueItems = activeQueue === 'withdrawals' ? pendingWithdrawals : pendingDeposits

  const summaryCards = useMemo(() => ([
    {
      title: 'Users monitored',
      value: formatNumber(stats.totalUsers),
      growth: stats.growth?.userGrowth,
      icon: cilPeople,
      color: 'info',
      subtitle: `${formatNumber(stats.onlineUsers)} online right now`,
    },
    {
      title: 'Deposits processed',
      value: formatCurrency(stats.totalDeposit),
      growth: stats.growth?.depositGrowth,
      icon: cilArrowCircleBottom,
      color: 'success',
      subtitle: `${formatCurrency(stats.thisMonthDeposits)} this month`,
    },
    {
      title: 'Withdrawals processed',
      value: formatCurrency(stats.totalWithdraw),
      growth: stats.growth?.withdrawGrowth,
      icon: cilArrowCircleTop,
      color: 'danger',
      subtitle: `${formatCurrency(stats.thisMonthWithdraws)} this month`,
    },
    {
      title: 'Managed balance',
      value: formatCurrency(stats.totalBalance),
      icon: cilWallet,
      color: 'primary',
      subtitle: `${formatCurrency(toNumber(stats.totalDeposit) - toNumber(stats.totalWithdraw))} net flow`,
    },
    {
      title: 'Betting volume',
      value: formatCurrency(stats.thisMonthBetting),
      growth: stats.growth?.bettingGrowth,
      icon: cilChart,
      color: 'warning',
      subtitle: `${formatCurrency(stats.lastMonthBetting)} last month`,
    },
    {
      title: 'Operational queues',
      value: formatNumber(pendingDeposits.length + pendingWithdrawals.length),
      icon: cilLayers,
      color: 'secondary',
      subtitle: `${pendingDeposits.length} deposits • ${pendingWithdrawals.length} withdrawals`,
    },
  ]), [pendingDeposits.length, pendingWithdrawals.length, stats])

  const networkDistribution = useMemo(() => ({
    labels: ['Users', 'Agents', 'SubAgents', 'Affiliates'],
    values: [users.length || stats.totalUsers || 0, agents.length, subagents.length, affiliates.length],
  }), [affiliates.length, agents.length, stats.totalUsers, subagents.length, users.length])

  const operationsBarData = useMemo(() => ({
    labels: ['Today Deposit', 'Today Withdraw', 'This Month Users', 'Pending Deposit', 'Pending Withdraw'],
    datasets: [
      {
        label: 'Operational volume',
        backgroundColor: [
          'rgba(45, 153, 255, 0.75)',
          'rgba(246, 93, 93, 0.75)',
          'rgba(51, 153, 102, 0.75)',
          'rgba(255, 193, 7, 0.75)',
          'rgba(111, 66, 193, 0.75)',
        ],
        borderRadius: 8,
        data: [
          toNumber(stats.thisMonthDeposits),
          toNumber(stats.thisMonthWithdraws),
          toNumber(stats.thisMonthNewUsers),
          pendingDeposits.length,
          pendingWithdrawals.length,
        ],
      },
    ],
  }), [pendingDeposits.length, pendingWithdrawals.length, stats.thisMonthDeposits, stats.thisMonthNewUsers, stats.thisMonthWithdraws])

  const activityFeed = useMemo(() => buildActivityFeed(recentActivity), [recentActivity])

  const handleQueueAction = useCallback(
    async (transaction, actionType, reason = '') => {
      const transactionID = transaction?.transactionID || transaction?._id
      const userId = transaction?.userId || transaction?.user?._id || transaction?.user?.userId
      const actionKey = transactionID || `${transaction?.createdAt}-${actionType}`

      if (!transactionID || !userId) {
        addToast('Missing transaction or user information for this action.', 'danger')
        return
      }

      setActionLoading((current) => ({
        ...current,
        [actionKey]: true,
      }))

      try {
        const response = await SubAdminServices.updateDepositwidthrowalStatus(
          transactionID,
          userId,
          actionType,
          reason,
        )

        addToast(
          response?.message || `Transaction ${actionType === 1 ? 'approved' : 'rejected'} successfully.`,
          'success',
        )

        await loadDashboard({ silent: true })
      } catch (actionError) {
        addToast(actionError.message || 'Failed to update transaction status.', 'danger')
      } finally {
        setActionLoading((current) => ({
          ...current,
          [actionKey]: false,
        }))
      }
    },
    [addToast, loadDashboard],
  )

  const openConfirmationModal = useCallback((transaction, actionType) => {
    setRejectionReason('')
    setRejectionReasonError('')
    setPendingConfirmation({ transaction, actionType })
  }, [])

  const closeConfirmationModal = useCallback(() => {
    setRejectionReason('')
    setRejectionReasonError('')
    setPendingConfirmation(null)
  }, [])

  const confirmQueueAction = useCallback(async () => {
    if (!pendingConfirmation?.transaction || !pendingConfirmation?.actionType) {
      return
    }

    const { transaction, actionType } = pendingConfirmation

    if (actionType === 2 && !rejectionReason.trim()) {
      setRejectionReasonError('Rejection reason is required.')
      return
    }

    closeConfirmationModal()
    await handleQueueAction(transaction, actionType, rejectionReason.trim())
  }, [closeConfirmationModal, handleQueueAction, pendingConfirmation, rejectionReason])

  const confirmationTransaction = pendingConfirmation?.transaction
  const confirmationActionType = pendingConfirmation?.actionType
  const isRejectConfirmation = confirmationActionType === 2
  const confirmationActionLabel = confirmationActionType === 1 ? 'approve' : 'reject'
  const confirmationActionTone = confirmationActionType === 1 ? 'success' : 'danger'
  const confirmationActionKey = confirmationTransaction
    ? confirmationTransaction.transactionID || confirmationTransaction._id
    : null
  const confirmationRejectionReason = getTransactionRejectionReason(confirmationTransaction)

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center" style={{ minHeight: '50vh' }}>
        <CSpinner color="primary" size="lg" />
        <span className="ms-3 fw-semibold">Loading advanced subadmin dashboard...</span>
      </div>
    )
  }

  if (error && !dashboard) {
    return (
      <CCard className="border-0 shadow-sm">
        <CCardBody className="text-center py-5">
          <CIcon icon={cilShieldAlt} size="3xl" className="text-danger mb-3" />
          <h4>Unable to load dashboard</h4>
          <p className="text-body-secondary mb-4">{error}</p>
          <CButton color="primary" onClick={() => loadDashboard()}>
            Retry dashboard sync
          </CButton>
        </CCardBody>
      </CCard>
    )
  }

  return (
    <>
      <CCard
        className="mb-4 border-0 text-white shadow"
        style={{ background: 'linear-gradient(135deg, #1f4fff 0%, #6f42c1 55%, #15aabf 100%)' }}
      >
        <CCardBody className="p-4 p-lg-5">
          <CRow className="align-items-center g-4">
            <CCol lg={8}>
              <div className="d-flex align-items-center gap-2 mb-3">
                <CBadge color="light" textColor="dark">SubAdmin Control Center</CBadge>
                <CBadge color={platformHealth.status === 'OK' ? 'success' : 'warning'}>
                  Backend {platformHealth.status || 'Unknown'}
                </CBadge>
              </div>
              <h2 className="fw-bold mb-3">Advanced network intelligence for your SubAdmin operations</h2>
              <p className="mb-4 text-white text-opacity-75">
                Track growth, queues, user activity, and network health from one live backend-powered dashboard.
              </p>
              <div className="d-flex flex-wrap gap-2">
                <CButton color="light" onClick={() => loadDashboard()}>
                  <CIcon icon={cilLoopCircular} className="me-2" />
                  Refresh now
                </CButton>
                <CButton color="dark" variant="outline" component={Link} to="/subadmin/subadminAgentList">
                  <CIcon icon={cilExternalLink} className="me-2" />
                  Open agent management
                </CButton>
              </div>
            </CCol>
            <CCol lg={4}>
              <CCard className="border-0 bg-white bg-opacity-10 h-100">
                <CCardBody>
                  <div className="text-uppercase small text-white text-opacity-75 mb-2">Last sync</div>
                  <div className="fs-5 fw-semibold mb-3">{formatDateTime(lastUpdated)}</div>
                  <div className="small text-white text-opacity-75 mb-2">Current focus</div>
                  <div className="d-flex align-items-center justify-content-between mb-2">
                    <span>Pending queues</span>
                    <span className="fw-semibold">{pendingDeposits.length + pendingWithdrawals.length}</span>
                  </div>
                  <CProgress
                    value={Math.min(100, (pendingDeposits.length + pendingWithdrawals.length) * 5)}
                    color="warning"
                    className="mb-3"
                  />
                  <div className="d-flex align-items-center justify-content-between mb-2">
                    <span>Network coverage</span>
                    <span className="fw-semibold">{users.length + agents.length + subagents.length + affiliates.length}</span>
                  </div>
                  <CProgress
                    value={Math.min(100, (users.length + agents.length + subagents.length + affiliates.length) * 2)}
                    color="info"
                  />
                </CCardBody>
              </CCard>
            </CCol>
          </CRow>
        </CCardBody>
      </CCard>

      <CRow className="g-4 mb-4">
        {summaryCards.map((card) => (
          <CCol sm={6} xl={4} xxl={2} key={card.title}>
            <SummaryMetricCard {...card} />
          </CCol>
        ))}
      </CRow>

      <CRow className="g-4 mb-4">
        <CCol xl={8}>
          <CCard className="border-0 shadow-sm h-100">
            <CCardHeader className="bg-body d-flex justify-content-between align-items-center">
              <div>
                <div className="fw-semibold">12-Month Deposits Trend</div>
                <div className="small text-body-secondary">Monthly deposits, average trend, and current net flow</div>
              </div>
              <CBadge color="info">Live backend data</CBadge>
            </CCardHeader>
            <CCardBody>
              <MainChart stats={stats} />
            </CCardBody>
          </CCard>
        </CCol>

        <CCol xl={4}>
          <CCard className="border-0 shadow-sm h-100">
            <CCardHeader className="bg-body d-flex justify-content-between align-items-center">
              <div className="fw-semibold">Network mix</div>
              <CIcon icon={cilGroup} />
            </CCardHeader>
            <CCardBody>
              <div style={{ height: '260px' }}>
                <CChartDoughnut
                  data={{
                    labels: networkDistribution.labels,
                    datasets: [
                      {
                        data: networkDistribution.values,
                        backgroundColor: ['#3399ff', '#f9b115', '#e55353', '#2eb85c'],
                        borderWidth: 0,
                      },
                    ],
                  }}
                  options={{
                    maintainAspectRatio: false,
                    plugins: {
                      legend: {
                        position: 'bottom',
                      },
                    },
                  }}
                />
              </div>
              <div className="mt-4">
                {networkDistribution.labels.map((label, index) => (
                  <div key={label} className="d-flex justify-content-between align-items-center py-1">
                    <span className="text-body-secondary">{label}</span>
                    <span className="fw-semibold">{formatNumber(networkDistribution.values[index])}</span>
                  </div>
                ))}
              </div>
            </CCardBody>
          </CCard>
        </CCol>
      </CRow>

      <CRow className="g-4 mb-4">
        <CCol xl={5}>
          <CCard className="border-0 shadow-sm h-100">
            <CCardHeader className="bg-body d-flex justify-content-between align-items-center">
              <div>
                <div className="fw-semibold">Operations heat</div>
                <div className="small text-body-secondary">Today and monthly operational pressure</div>
              </div>
              <CIcon icon={cilGraph} />
            </CCardHeader>
            <CCardBody>
              <div style={{ height: '260px' }}>
                <CChartBar
                  data={operationsBarData}
                  options={{
                    maintainAspectRatio: false,
                    plugins: {
                      legend: {
                        display: false,
                      },
                    },
                    scales: {
                      x: {
                        grid: {
                          display: false,
                        },
                      },
                      y: {
                        beginAtZero: true,
                        ticks: {
                          callback: (value) => formatNumber(value),
                        },
                      },
                    },
                  }}
                />
              </div>
            </CCardBody>
          </CCard>
        </CCol>

        <CCol xl={7}>
          <CCard className="border-0 shadow-sm h-100">
            <CCardHeader className="bg-body d-flex justify-content-between align-items-center">
              <div>
                <div className="fw-semibold">Monthly performance snapshot</div>
                <div className="small text-body-secondary">Compare deposit, withdrawal, user, and betting momentum</div>
              </div>
              <CIcon icon={cilSpeedometer} />
            </CCardHeader>
            <CCardBody>
              {[
                { label: 'Deposits growth', value: stats.growth?.depositGrowth, icon: cilArrowBottom, tone: 'success' },
                { label: 'Withdraw growth', value: stats.growth?.withdrawGrowth, icon: cilArrowTop, tone: 'danger' },
                { label: 'User growth', value: stats.growth?.userGrowth, icon: cilPeople, tone: 'info' },
                { label: 'Betting growth', value: stats.growth?.bettingGrowth, icon: cilChart, tone: 'warning' },
              ].map((item) => {
                const numericValue = Math.abs(toNumber(item.value))

                return (
                  <div key={item.label} className="mb-4">
                    <div className="d-flex justify-content-between align-items-center mb-2">
                      <div className="d-flex align-items-center gap-2">
                        <CIcon icon={item.icon} className={`text-${item.tone}`} />
                        <span className="fw-semibold">{item.label}</span>
                      </div>
                      <span className={`fw-semibold text-${growthColor(item.value)}`}>{formatGrowth(item.value)}</span>
                    </div>
                    <CProgress color={item.tone} value={Math.min(100, numericValue)} />
                  </div>
                )
              })}
            </CCardBody>
          </CCard>
        </CCol>
      </CRow>

      <CRow className="g-4 mb-4">
        <CCol xl={7}>
          <CCard className="border-0 shadow-sm h-100">
            <CCardHeader className="bg-body d-flex justify-content-between align-items-center">
              <div>
                <div className="fw-semibold">Approval command queue</div>
                <div className="small text-body-secondary">Review the latest pending items awaiting SubAdmin action</div>
              </div>
              <CButtonGroup>
                <CButton
                  color={activeQueue === 'deposits' ? 'success' : 'outline-success'}
                  onClick={() => setActiveQueue('deposits')}
                >
                  Deposits ({pendingDeposits.length})
                </CButton>
                <CButton
                  color={activeQueue === 'withdrawals' ? 'danger' : 'outline-danger'}
                  onClick={() => setActiveQueue('withdrawals')}
                >
                  Withdrawals ({pendingWithdrawals.length})
                </CButton>
              </CButtonGroup>
            </CCardHeader>
            <CCardBody className="p-0">
              {queueItems.length === 0 ? (
                <div className="text-center py-5 text-body-secondary">No pending items in this queue.</div>
              ) : (
                <CTable align="middle" hover responsive className="mb-0">
                  <CTableHead>
                    <CTableRow>
                      <CTableHeaderCell>Member</CTableHeaderCell>
                      <CTableHeaderCell>Amount</CTableHeaderCell>
                      <CTableHeaderCell>Requested</CTableHeaderCell>
                      <CTableHeaderCell>Reason</CTableHeaderCell>
                      <CTableHeaderCell>Status</CTableHeaderCell>
                      <CTableHeaderCell className="text-end">Actions</CTableHeaderCell>
                    </CTableRow>
                  </CTableHead>
                  <CTableBody>
                    {queueItems.map((transaction) => (
                      <CTableRow key={transaction._id || transaction.transactionID}>
                        <CTableDataCell>
                          <div className="fw-semibold">{getEntityName(transaction.user)}</div>
                          <div className="small text-body-secondary">{getEntityEmail(transaction.user)}</div>
                        </CTableDataCell>
                        <CTableDataCell className="fw-semibold">
                          {formatCurrency(transaction.amount || transaction.base_amount)}
                        </CTableDataCell>
                        <CTableDataCell>{formatDateTime(transaction.createdAt)}</CTableDataCell>
                        <CTableDataCell>
                          {(() => {
                            const reason = getTransactionRejectionReason(transaction)

                            if (!reason) {
                              return <span className="text-body-secondary">—</span>
                            }

                            const preview = getReasonPreview(reason)
                            return <span title={reason}>{preview}</span>
                          })()}
                        </CTableDataCell>
                        <CTableDataCell>
                          <CBadge color="warning">Pending approval</CBadge>
                        </CTableDataCell>
                        <CTableDataCell className="text-end">
                          <div className="d-inline-flex gap-2">
                            <CButton
                              size="sm"
                              color="success"
                              disabled={Boolean(actionLoading[transaction.transactionID || transaction._id])}
                              onClick={() => openConfirmationModal(transaction, 1)}
                            >
                              {actionLoading[transaction.transactionID || transaction._id] ? (
                                <>
                                  <CSpinner size="sm" className="me-2" />
                                  Working...
                                </>
                              ) : (
                                'Approve'
                              )}
                            </CButton>
                            <CButton
                              size="sm"
                              color="danger"
                              variant="outline"
                              disabled={Boolean(actionLoading[transaction.transactionID || transaction._id])}
                              onClick={() => openConfirmationModal(transaction, 2)}
                            >
                              Reject
                            </CButton>
                          </div>
                        </CTableDataCell>
                      </CTableRow>
                    ))}
                  </CTableBody>
                </CTable>
              )}
            </CCardBody>
          </CCard>
        </CCol>

        <CCol xl={5}>
          <CCard className="border-0 shadow-sm h-100">
            <CCardHeader className="bg-body d-flex justify-content-between align-items-center">
              <div>
                <div className="fw-semibold">Live activity stream</div>
                <div className="small text-body-secondary">Recent logins, signups, deposits, and withdrawals</div>
              </div>
              <CIcon icon={cilBell} />
            </CCardHeader>
            <CCardBody className="px-0 py-0">
              {activityFeed.length === 0 ? (
                <div className="text-center py-5 text-body-secondary">No recent activity available.</div>
              ) : (
                <CListGroup flush>
                  {activityFeed.map((item) => (
                    <CListGroupItem key={item.id} className="border-start-0 border-end-0 py-3">
                      <div className="d-flex gap-3">
                        <div
                          className={`rounded-circle bg-${item.color} bg-opacity-10 text-${item.color} d-flex align-items-center justify-content-center`}
                          style={{ width: '2.5rem', height: '2.5rem', flexShrink: 0 }}
                        >
                          <CIcon icon={item.icon} />
                        </div>
                        <div className="flex-grow-1">
                          <div className="fw-semibold">{item.type}</div>
                          <div>{item.title}</div>
                          <div className="small text-body-secondary">{item.subtitle}</div>
                        </div>
                        <div className="small text-body-secondary text-nowrap">
                          <CIcon icon={cilClock} className="me-1" />
                          {formatDateTime(item.timestamp)}
                        </div>
                      </div>
                    </CListGroupItem>
                  ))}
                </CListGroup>
              )}
            </CCardBody>
          </CCard>
        </CCol>
      </CRow>

      <CRow className="g-4">
        <CCol xl={6}>
          <TeamTable title="Recent users" badgeColor="info" items={users.slice(0, 6)} emptyText="No users loaded." />
        </CCol>
        <CCol xl={6}>
          <TeamTable title="Agent network" badgeColor="warning" items={agents.slice(0, 6)} emptyText="No agents found." />
        </CCol>
        <CCol xl={6}>
          <TeamTable title="SubAgent network" badgeColor="primary" items={subagents.slice(0, 6)} emptyText="No subagents found." />
        </CCol>
        <CCol xl={6}>
          <TeamTable title="Affiliate network" badgeColor="success" items={affiliates.slice(0, 6)} emptyText="No affiliates found." />
        </CCol>
      </CRow>

      {error && (
        <div className="mt-4 small text-danger fw-semibold">
          Some dashboard sections could not be refreshed cleanly: {error}
        </div>
      )}

      <CModal
        alignment="center"
        visible={Boolean(pendingConfirmation)}
        onClose={closeConfirmationModal}
      >
        <CModalHeader>
          <CModalTitle>
            Confirm {confirmationActionLabel === 'approve' ? 'approval' : 'rejection'}
          </CModalTitle>
        </CModalHeader>
        <CModalBody>
          {confirmationTransaction ? (
            <>
              <p className="mb-3">
                You are about to <strong>{confirmationActionLabel}</strong> this
                {' '}<strong>{activeQueue === 'withdrawals' ? 'withdrawal' : 'deposit'}</strong> request.
              </p>
              <CCard className="border-0 bg-body-tertiary mb-0">
                <CCardBody>
                  <div className="mb-2">
                    <span className="text-body-secondary">Member:</span>{' '}
                    <strong>{getEntityName(confirmationTransaction.user)}</strong>
                  </div>
                  <div className="mb-2">
                    <span className="text-body-secondary">Contact:</span>{' '}
                    <strong>{getEntityEmail(confirmationTransaction.user)}</strong>
                  </div>
                  <div className="mb-2">
                    <span className="text-body-secondary">Amount:</span>{' '}
                    <strong>{formatCurrency(confirmationTransaction.amount || confirmationTransaction.base_amount)}</strong>
                  </div>
                  <div className="mb-2">
                    <span className="text-body-secondary">Requested:</span>{' '}
                    <strong>{formatDateTime(confirmationTransaction.createdAt)}</strong>
                  </div>
                  <div>
                    <span className="text-body-secondary">Transaction ID:</span>{' '}
                    <strong>{confirmationTransaction.transactionID || confirmationTransaction._id || '—'}</strong>
                  </div>

                  {confirmationRejectionReason && (
                    <div className="mt-2">
                      <span className="text-body-secondary">Stored rejection reason:</span>{' '}
                      <strong>{confirmationRejectionReason}</strong>
                    </div>
                  )}

                  {isRejectConfirmation && (
                    <div className="mt-3">
                      <label htmlFor="reject-reason" className="form-label fw-semibold mb-2">
                        Rejection reason <span className="text-danger">*</span>
                      </label>
                      <textarea
                        id="reject-reason"
                        className={`form-control ${rejectionReasonError ? 'is-invalid' : ''}`}
                        placeholder="Write the reason for rejection (required for audit)..."
                        rows={3}
                        value={rejectionReason}
                        onChange={(event) => {
                          setRejectionReason(event.target.value)
                          if (rejectionReasonError && event.target.value.trim()) {
                            setRejectionReasonError('')
                          }
                        }}
                      />
                      {rejectionReasonError && <div className="invalid-feedback d-block">{rejectionReasonError}</div>}
                    </div>
                  )}
                </CCardBody>
                <CCardFooter className={`bg-${confirmationActionTone} bg-opacity-10 border-0 small`}>
                  This action updates a financial request in the backend and refreshes the queue immediately.
                </CCardFooter>
              </CCard>
            </>
          ) : null}
        </CModalBody>
        <CModalFooter>
          <CButton color="secondary" variant="outline" onClick={closeConfirmationModal}>
            Cancel
          </CButton>
          <CButton
            color={confirmationActionTone}
            disabled={Boolean(confirmationActionKey && actionLoading[confirmationActionKey]) || (isRejectConfirmation && !rejectionReason.trim())}
            onClick={confirmQueueAction}
          >
            {confirmationActionKey && actionLoading[confirmationActionKey] ? (
              <>
                <CSpinner size="sm" className="me-2" />
                Processing...
              </>
            ) : (
              `Yes, ${confirmationActionLabel}`
            )}
          </CButton>
        </CModalFooter>
      </CModal>
    </>
  )
}

export default Dashboard