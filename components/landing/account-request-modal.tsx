'use client'

import React from "react"

import { useState } from 'react'
import { CheckCircle2 } from 'lucide-react'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'

interface AccountRequestModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function AccountRequestModal({ open, onOpenChange }: AccountRequestModalProps) {
  const [username, setUsername] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!username.trim() || !email.trim()) {
      return
    }

    setIsSubmitting(true)

    // Simulate submission delay
    await new Promise((resolve) => setTimeout(resolve, 1000))

    setIsSuccess(true)
    setUsername('')
    setEmail('')
    setMessage('')
    setIsSubmitting(false)
  }

  const handleClose = (open: boolean) => {
    if (!open) {
      setIsSuccess(false)
    }
    onOpenChange(open)
  }

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="glass-card border-primary/20 sm:max-w-md">
        {isSuccess ? (
          <div className="flex flex-col items-center gap-4 py-6 text-center">
            <CheckCircle2 className="h-16 w-16 text-primary" />
            <div>
              <h3 className="text-xl font-semibold text-foreground">Request Submitted!</h3>
              <p className="mt-2 text-muted-foreground">
                Thanks! We will contact you soon with your Hive account details.
              </p>
            </div>
            <Button onClick={() => handleClose(false)} className="mt-2 glow-cyan-sm">
              Close
            </Button>
          </div>
        ) : (
          <>
            <DialogHeader>
              <DialogTitle className="text-xl text-foreground">Request a Hive Account</DialogTitle>
              <DialogDescription className="text-muted-foreground">
                New to Hive? We can help you get started with a free account. Fill out the form below
                and we will reach out to you.
              </DialogDescription>
            </DialogHeader>

            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div className="flex flex-col gap-2">
                <Label htmlFor="username" className="text-foreground">
                  Desired Username <span className="text-primary">*</span>
                </Label>
                <Input
                  id="username"
                  placeholder="e.g., coolcreator"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="border-border bg-secondary/50 text-foreground placeholder:text-muted-foreground"
                  required
                />
              </div>

              <div className="flex flex-col gap-2">
                <Label htmlFor="email" className="text-foreground">
                  Email <span className="text-primary">*</span>
                </Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="border-border bg-secondary/50 text-foreground placeholder:text-muted-foreground"
                  required
                />
              </div>

              <div className="flex flex-col gap-2">
                <Label htmlFor="message" className="text-foreground">
                  Message (optional)
                </Label>
                <Textarea
                  id="message"
                  placeholder="Tell us a bit about yourself..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="border-border bg-secondary/50 text-foreground placeholder:text-muted-foreground"
                  rows={3}
                />
              </div>

              <Button type="submit" className="mt-2 glow-cyan-sm" disabled={isSubmitting}>
                {isSubmitting ? 'Submitting...' : 'Submit Request'}
              </Button>
            </form>
          </>
        )}
      </DialogContent>
    </Dialog>
  )
}
