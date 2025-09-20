import { redirect } from 'next/navigation'

export default function UserDashboard() {
  // Redirect to feed page as the main user dashboard
  redirect('/user/feed')
}
