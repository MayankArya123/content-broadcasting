"use client"

import { useEffect, useMemo, useState } from "react"
import { usePathname } from "next/navigation"
import { DashboardLayout } from "@/layouts/DashboardLayout"
import * as approvalService from "@/services/approval.service"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Modal } from "@/components/ui/modal"
import { useToast } from "@/components/ui/toast"

export default function PendingApprovalsPage() {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [selected, setSelected] = useState(null)
  const [reason, setReason] = useState("")
  const [modalOpen, setModalOpen] = useState(false)
  const [actionLoading, setActionLoading] = useState(false)
  const { addToast } = useToast()
  const pathname = usePathname()

  const loadItems = async () => {
    setLoading(true)
    try {
      const data = await approvalService.getPendingContent()
      setItems(data)
    } catch (error) {
      setItems([])
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadItems()
  }, [pathname])

  const handleApprove = async (id) => {
    setActionLoading(true)
    try {
      await approvalService.approveContent(id)
      addToast({ title: "Approved", description: "Content is now live." })
      loadItems()
    } catch (error) {
      addToast({ title: "Approval failed", description: error.message, variant: "destructive" })
    } finally {
      setActionLoading(false)
    }
  }

  const handleRejectClick = (item) => {
    setSelected(item)
    setReason("")
    setModalOpen(true)
  }

  const handleReject = async () => {
    if (!reason.trim()) return
    setActionLoading(true)
    try {
      await approvalService.rejectContent(selected.id, reason.trim())
      addToast({ title: "Rejected", description: "The content has been rejected." })
      setModalOpen(false)
      loadItems()
    } catch (error) {
      addToast({ title: "Rejection failed", description: error.message, variant: "destructive" })
    } finally {
      setActionLoading(false)
    }
  }

  const previewItems = useMemo(() => items.slice(0, 10), [items])

  return (
    <DashboardLayout role="principal">
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-semibold text-slate-950">Pending Approvals</h1>
          <p className="mt-2 text-sm text-slate-600">Review, approve, or reject uploads from teachers.</p>
        </div>
        <Card>
          <CardHeader>
            <CardTitle>Pending queue</CardTitle>
          </CardHeader>
          <CardContent>
            {loading ? (
              <p className="text-slate-600">Loading pending items...</p>
            ) : previewItems.length === 0 ? (
              <p className="text-slate-600">No items are waiting for approval.</p>
            ) : (
              <div className="space-y-4">
                {previewItems.map((item) => (
                  <div key={item.id} className="rounded-3xl border border-slate-200 bg-slate-50 p-4 sm:flex sm:items-start sm:justify-between">
                    <div className="sm:flex-1">
                      <h3 className="text-base font-semibold text-slate-950">{item.title}</h3>
                      <p className="mt-1 text-sm text-slate-600">{item.subject}</p>
                      <p className="mt-2 text-sm text-slate-500">{item.description}</p>
                      <p className="mt-2 text-sm text-slate-500">Teacher: {item.teacherEmail}</p>
                    </div>
                    <div className="mt-4 flex flex-wrap gap-2 sm:mt-0 sm:flex-col sm:items-end">
                      <Badge variant="pending">Pending</Badge>
                      <Button variant="default" onClick={() => handleApprove(item.id)} disabled={actionLoading}>
                        Approve
                      </Button>
                      <Button variant="destructive" onClick={() => handleRejectClick(item)} disabled={actionLoading}>
                        Reject
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Reject content"
        action={
          <Button variant="destructive" onClick={handleReject} disabled={actionLoading || !reason.trim()}>
            {actionLoading ? "Rejecting..." : "Reject"}
          </Button>
        }
        secondaryAction={
          <Button variant="outline" onClick={() => setModalOpen(false)}>
            Cancel
          </Button>
        }
      >
        <p className="text-sm text-slate-600">Provide a reason for rejecting this content.</p>
        <textarea
          className="w-full rounded-2xl border border-slate-200 bg-white px-3 py-3 text-sm text-slate-950 outline-none transition focus:border-slate-400 focus:ring-2 focus:ring-slate-200"
          rows={5}
          value={reason}
          onChange={(e) => setReason(e.target.value)}
          placeholder="Enter rejection reason"
        />
      </Modal>
    </DashboardLayout>
  )
}
