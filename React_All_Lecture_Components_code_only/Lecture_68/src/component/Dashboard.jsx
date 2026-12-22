/* eslint-disable react-refresh/only-export-components */
import withAuth from "../../utils/withAuth"

function Dashboard() {
  return (
    <div>Dashboard</div>
  )
}

export const AuthDashboard = withAuth(Dashboard);