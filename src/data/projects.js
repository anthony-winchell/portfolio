// `highlights` is the short version, `sections` is the write-up on the project
// page, and `flow` is the architecture list beside it.

export const projects = [
  {
    slug: "tuchat",
    file: "tuchat.go",
    name: "TuChat",
    summary:
      "A self-hosted chat server and terminal client in Go, with accounts and rooms over a JSON protocol on raw TCP.",
    highlights: [
      "A bounded outbox per client, so one slow connection can't block a room",
      "Bcrypt-hashed accounts and password-protected rooms",
      "Dockerized server with graceful shutdown",
    ],
    tech: ["Go", "TCP", "Bubble Tea", "Docker"],
    source: [
      { label: "Source", href: "https://github.com/anthony-winchell/TuChat" },
    ],
    flow: [
      "Bubble Tea client",
      "JSON over TCP",
      "Connection goroutine",
      "Room broadcast",
      "Per-client outbox",
      "Writer goroutine",
    ],
    sections: [
      {
        title: "How it works",
        text: "The server accepts raw TCP connections and exchanges newline-delimited JSON. The terminal client is a Bubble Tea program, and both sides import the same protocol package, so there is one definition of a message.",
      },
      {
        title: "A slow client can't stall a room",
        text: "Each connection has its own writer goroutine, fed by a channel that holds 64 messages. Send never blocks: if a client's outbox is full, the server disconnects that client instead of making everyone else wait.",
        code: {
          file: "server/clients.go",
          text: `func (c *Client) Send(msg protocol.Message) error {
	select {
	case <-c.done:
		return errors.New("connection closed")

	default:
	}
	select {
	case c.outbox <- msg:
		return nil

	default:
		go c.stop()
		return errors.New("outbox full; client evicted")
	}
}`,
        },
      },
      {
        title: "Short-lived locks",
        text: "The server, each room, and each user guard their own state with a mutex. A broadcast copies the member list under a read lock and releases it before sending, so the room isn't locked while messages are being queued.",
      },
      {
        title: "Accounts and rooms",
        text: "Account and room passwords are hashed with bcrypt. Logging in allows three attempts within two minutes. Whoever creates a room owns it, and can set a password or promote admins, who can set the topic and kick people.",
      },
      {
        title: "Restarts and shutdown",
        text: "Settings are written to a temporary file and renamed into place, so an interrupted write doesn't leave a half-written config. Each room keeps an append-only log that /history reads back. On shutdown the server stops accepting connections, tells everyone, and waits for its goroutines to finish.",
      },
    ],
  },

  {
    slug: "spotui",
    file: "spotui.go",
    name: "spotui",
    summary:
      "A Spotify terminal client with playback controls, search, playlists and a Now Playing view.",
    highlights: [
      "OAuth login using PKCE, with no client secret",
      "Login tokens stored in the operating system's keyring",
      "Debounced input and backoff that honors Spotify's rate limits",
      "Vim-style keyboard controls",
    ],
    tech: ["Go", "Bubble Tea", "OAuth 2.0", "Spotify API"],
    source: [
      { label: "Source", href: "https://github.com/anthony-winchell/spotui" },
    ],
    flow: [
      "Key press",
      "Local state changes",
      "Debounce (300ms)",
      "Spotify Web API",
      "Playback sync (5s)",
      "Reconcile",
    ],
    sections: [
      {
        title: "Responsive over a slow API",
        text: "Volume, seek, shuffle, and repeat change on screen right away, and the request goes out once the key has been idle for 300ms. Each press gets a sequence number, so only the latest one is sent.",
      },
      {
        title: "Reconciling with Spotify",
        text: "Spotify can take a moment to report a change it has already accepted. While a change is pending, the local value wins over the fetched one, until Spotify catches up or five seconds pass. Without that, controls would flicker back to their old value.",
        code: {
          file: "internal/ui/update.go",
          text: `// reconcileValue keeps our pending value until Spotify reports the same one
func reconcileValue[T comparable](p *pending, now time.Time, ours T, theirs *T) {
	if !p.active(now) {
		return
	}

	if *theirs == ours {
		p.confirm() // Spotify caught up
		return
	}

	*theirs = ours // not yet; keep ours
}`,
        },
      },
      {
        title: "Login without a secret",
        text: "Login uses the OAuth authorization code flow with PKCE. A short-lived server on 127.0.0.1 receives the redirect and checks its state value. The refresh token goes in the operating system's credential store, and access tokens are renewed a minute before they expire.",
      },
      {
        title: "Polling politely",
        text: "Playback is fetched every five seconds and progress is estimated in between, so the bar moves every second without a request. When Spotify rate-limits a request, the next sync waits for the Retry-After it sent.",
      },
      {
        title: "One list, many types",
        text: "Playlists, liked songs, recent plays, and search results share one generic list type that handles loading, errors, the cursor, and scrolling.",
      },
    ],
  },

  {
    slug: "flosight",
    file: "flosight.tsx",
    name: "FloSight Drones",
    summary:
      "Marketing site, lead dashboard and content admin for a drone services business in Central Florida, backed by a Go API.",
    highlights: [
      "Go API with Gin, JWT authentication and PostgreSQL",
      "Phone alerts for new leads that retry until they're delivered",
      "Photo uploads resized and stripped of GPS data before storage",
      "Private dashboard for leads, the photo gallery and news posts",
    ],
    tech: ["Go", "Gin", "PostgreSQL", "Next.js", "TypeScript"],
    live: "https://www.flosightdrones.com/",
    source: [
      {
        label: "Frontend source",
        href: "https://github.com/anthony-winchell/flosight-next",
      },
    ],
    flow: [
      "Consultation form",
      "Zod validation",
      "Go API (Gin)",
      "PostgreSQL",
      "Outbox worker",
      "Push alert (ntfy)",
    ],
    sections: [
      {
        title: "From visitor to lead",
        text: "The consultation form is validated in the browser with React Hook Form and Zod, then again by the API's binding rules. A valid request is saved as a new lead first, and only then does the owner get a push notification on their phone, with a button to call the visitor back.",
      },
      {
        title: "Alerts that don't get lost",
        text: "Each lead is saved as not yet notified. A background goroutine sends every lead still waiting, marks it done, and tries again every 30 seconds if the notification service is down. Saving a lead wakes the worker through a channel with room for one signal, so the request never waits on it. A duplicate alert is possible, but a lost lead isn't.",
        code: {
          file: "internal/outbox/outbox.go",
          text: `// NotifyNewLead never blocks: if a wake-up is already pending,
// this one is dropped (the pending pass covers it)
func (w *Worker) NotifyNewLead(lead.Lead) {
	select {
	case w.wake <- struct{}{}:
	default:
	}
}

func (w *Worker) Run(ctx context.Context) {
	ticker := time.NewTicker(w.interval)
	defer ticker.Stop()
	for {
		w.pass(ctx) // also runs once at startup, to catch up after downtime
		select {
		case <-ctx.Done():
			return
		case <-ticker.C:
		case <-w.wake:
		}
	}
}`,
        },
      },
      {
        title: "The dashboard",
        text: "Leads are listed newest first, filtered by status, and moved from new through contacted, in progress, completed, and archived. The same dashboard edits the site's photo gallery and publishes news posts written in Markdown, which the public pages pick up within five minutes without a redeploy.",
      },
      {
        title: "Photo uploads",
        text: "Uploads are checked by their header before decoding, so an oversized image is rejected before it can fill memory. Photos are then rotated upright, shrunk to 2400 pixels on the long edge, and re-encoded as JPEG, which drops GPS and camera data, before going to an S3-compatible bucket.",
      },
      {
        title: "Access control",
        text: "The API is stateless. Submitting a lead and reading the gallery and posts are public. Everything under /api/admin goes through middleware that checks the JWT, accepting only HMAC signatures, and confirms the admin account still exists. Passwords are hashed with bcrypt, and logins with an unknown username take as long as a wrong password. Cross-origin requests are only allowed from the front end.",
      },
      {
        title: "Hosting",
        text: "The front end runs on Vercel. The API runs on Fly.io and stops when idle, so on startup it retries the database for up to a minute and runs its migrations. On shutdown it finishes in-flight requests and lets the alert worker complete its current send.",
      },
    ],
  },
];
