import { auth } from "@/lib/auth/auth"
import { prisma } from "@/lib/db/prisma"
import { redirect } from "next/navigation"
import ReportClient from "@/components/invitation/ReportClient"

interface ReportPageProps {
  params: {
    id: string
  }
}

export default async function ReportPage({ params }: ReportPageProps) {
  // Verify user session
  const session = await auth()
  
  if (!session?.user) {
    redirect("/login")
  }

  // Fetch invitation and check ownership
  const invite = await prisma.invite.findUnique({
    where: { id: params.id },
    include: {
      interactions: {
        orderBy: { timestamp: "asc" }
      }
    }
  })

  // Return 404 if invitation doesn't exist
  if (!invite) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-2">Invitation Not Found</h1>
          <p className="text-gray-600">The invitation you're looking for doesn't exist.</p>
        </div>
      </div>
    )
  }

  // Check invitation ownership - return 403 for unauthorized access
  if (invite.userId !== session.user.id) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-2">Unauthorized</h1>
          <p className="text-gray-600">You don't have permission to view this report.</p>
        </div>
      </div>
    )
  }

  return <ReportClient invite={invite} />
}
