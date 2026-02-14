"use client"

import { Invite, Interaction } from "@prisma/client"
import StatsCard from "./StatsCard"
import Link from "next/link"

interface ReportClientProps {
  invite: Invite & {
    interactions: Interaction[]
  }
}

export default function ReportClient({ invite }: ReportClientProps) {
  // Calculate time to acceptance
  const formatTimeToAcceptance = () => {
    if (!invite.accepted || !invite.acceptedAt) {
      return "Pending"
    }

    const createdTime = new Date(invite.createdAt).getTime()
    const acceptedTime = new Date(invite.acceptedAt).getTime()
    const diffMs = acceptedTime - createdTime

    const seconds = Math.floor(diffMs / 1000)
    const minutes = Math.floor(seconds / 60)
    const hours = Math.floor(minutes / 60)
    const days = Math.floor(hours / 24)

    if (days > 0) {
      return `${days} day${days > 1 ? "s" : ""}`
    } else if (hours > 0) {
      return `${hours} hour${hours > 1 ? "s" : ""}`
    } else if (minutes > 0) {
      return `${minutes} minute${minutes > 1 ? "s" : ""}`
    } else {
      return `${seconds} second${seconds > 1 ? "s" : ""}`
    }
  }

  const formatDate = (date: Date | null) => {
    if (!date) return "N/A"
    return new Date(date).toLocaleString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
      hour: "numeric",
      minute: "2-digit",
      hour12: true
    })
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 to-white py-6 sm:py-8 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-6 sm:mb-8">
          <Link 
            href="/create" 
            className="text-pink-600 hover:text-pink-700 mb-4 inline-block text-sm sm:text-base"
          >
            ← Back to Dashboard
          </Link>
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-2">
            Invitation Report
          </h1>
          <p className="text-sm sm:text-base text-gray-600">
            Invitation for <span className="font-semibold">{invite.inviteeName}</span>
          </p>
        </div>

        {/* Status Banner */}
        <div className={`mb-6 sm:mb-8 p-4 sm:p-6 rounded-lg ${
          invite.accepted 
            ? "bg-green-50 border-2 border-green-200" 
            : "bg-yellow-50 border-2 border-yellow-200"
        }`}>
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl sm:text-2xl font-bold mb-1">
                {invite.accepted ? "✅ Accepted!" : "⏳ Pending"}
              </h2>
              <p className="text-sm sm:text-base text-gray-700">
                {invite.accepted 
                  ? `Your invitation was accepted on ${formatDate(invite.acceptedAt)}`
                  : "Your invitation is waiting for a response"
                }
              </p>
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6 mb-6 sm:mb-8">
          <StatsCard
            title="Status"
            value={invite.accepted ? "Accepted" : "Pending"}
            icon={invite.accepted ? "💕" : "⏳"}
          />
          
          <StatsCard
            title="No Attempts"
            value={invite.noAttempts}
            icon="🏃"
          />
          
          <StatsCard
            title="Time to Accept"
            value={formatTimeToAcceptance()}
            icon="⏱️"
          />
          
          <StatsCard
            title="Total Interactions"
            value={invite.interactions.length}
            icon="👆"
          />
        </div>

        {/* Detailed Information */}
        <div className="bg-white rounded-lg shadow-md p-4 sm:p-6 mb-6 sm:mb-8">
          <h3 className="text-lg sm:text-xl font-bold mb-4 text-gray-900">Details</h3>
          <div className="space-y-3">
            <div className="flex flex-col sm:flex-row sm:justify-between py-2 border-b border-gray-100 gap-1">
              <span className="text-sm sm:text-base text-gray-600">Created</span>
              <span className="text-sm sm:text-base font-medium text-gray-900">{formatDate(invite.createdAt)}</span>
            </div>
            <div className="flex flex-col sm:flex-row sm:justify-between py-2 border-b border-gray-100 gap-1">
              <span className="text-sm sm:text-base text-gray-600">Invitee Name</span>
              <span className="text-sm sm:text-base font-medium text-gray-900">{invite.inviteeName}</span>
            </div>
            <div className="flex flex-col sm:flex-row sm:justify-between py-2 border-b border-gray-100 gap-1">
              <span className="text-sm sm:text-base text-gray-600">Color Theme</span>
              <span className="text-sm sm:text-base font-medium text-gray-900 capitalize">{invite.colorTheme}</span>
            </div>
            {invite.accepted && (
              <div className="flex flex-col sm:flex-row sm:justify-between py-2 border-b border-gray-100 gap-1">
                <span className="text-sm sm:text-base text-gray-600">Accepted At</span>
                <span className="text-sm sm:text-base font-medium text-gray-900">{formatDate(invite.acceptedAt)}</span>
              </div>
            )}
          </div>
        </div>

        {/* Interaction Timeline */}
        {invite.interactions.length > 0 && (
          <div className="bg-white rounded-lg shadow-md p-4 sm:p-6">
            <h3 className="text-lg sm:text-xl font-bold mb-4 text-gray-900">Interaction Timeline</h3>
            <div className="space-y-3">
              {invite.interactions.map((interaction) => (
                <div 
                  key={interaction.id}
                  className="flex items-center gap-3 sm:gap-4 py-2 sm:py-3 border-l-4 border-pink-300 pl-3 sm:pl-4"
                >
                  <span className="text-xl sm:text-2xl">
                    {interaction.type === "no_hover" ? "🖱️" : 
                     interaction.type === "no_tap" ? "👆" : "✅"}
                  </span>
                  <div className="flex-1">
                    <p className="text-sm sm:text-base font-medium text-gray-900">
                      {interaction.type === "no_hover" ? "No button evaded (hover)" :
                       interaction.type === "no_tap" ? "No button evaded (tap)" :
                       "Yes button clicked"}
                    </p>
                    <p className="text-xs sm:text-sm text-gray-600">
                      {formatDate(interaction.timestamp)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* View Invitation Link */}
        <div className="mt-6 sm:mt-8 text-center">
          <Link
            href={`/invite/${invite.id}`}
            className="inline-block bg-pink-500 text-white px-5 sm:px-6 py-2.5 sm:py-3 rounded-lg hover:bg-pink-600 transition-colors font-medium text-sm sm:text-base"
          >
            View Invitation Page
          </Link>
        </div>
      </div>
    </div>
  )
}
