'use client'

import { Bell, Moon, Search, Sun } from 'lucide-react'
import { useTheme } from 'next-themes'
import { useEffect, useState } from 'react'

import { Button } from '@schoolflow/ui'
import { CommandPalette } from './command-palette'

export function Topbar() {
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => { setMounted(true) }, [])

  return (
    <>
      <CommandPalette />
      <header className="flex h-14 items-center justify-between border-b border-border bg-surface px-6">
        {/* Command search trigger */}
        <button
          onClick={() => {
            const e = new KeyboardEvent('keydown', { key: 'k', metaKey: true, bubbles: true })
            document.dispatchEvent(e)
          }}
          className="flex items-center gap-2 rounded-md border border-border bg-slate-50 px-3 py-1.5 text-sm text-muted transition-colors hover:border-slate-300 hover:text-slate-700 dark:bg-slate-800 dark:hover:border-slate-600"
        >
          <Search className="h-3.5 w-3.5" />
          <span>ค้นหา...</span>
          <kbd className="ml-2 hidden rounded bg-slate-200 px-1.5 py-0.5 text-xs font-mono text-slate-500 dark:bg-slate-700 dark:text-slate-400 sm:inline-block">
            ⌘K
          </kbd>
        </button>

        <div className="flex items-center gap-1">
          {mounted && (
            <Button
              variant="ghost"
              size="icon"
              onClick={() => { setTheme(theme === 'dark' ? 'light' : 'dark') }}
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? (
                <Sun className="h-4 w-4" />
              ) : (
                <Moon className="h-4 w-4" />
              )}
            </Button>
          )}

          <Button variant="ghost" size="icon" aria-label="Notifications" className="relative">
            <Bell className="h-4 w-4" />
            <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-danger" />
          </Button>
        </div>
      </header>
    </>
  )
}
