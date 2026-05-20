import { useEffect, useState } from 'react'
import API_BASE from '../api'
import { getAuthHeader } from '../auth'

function JobsPage() {
  const [jobs, setJobs] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [search, setSearch] = useState('')

  useEffect(() => {
    const controller = new AbortController()

    async function loadJobs() {
      try {
        setLoading(true)
        setError('')
        const authHeader = getAuthHeader()

        const keyword = search.trim()
        const endpoint = keyword
          ? `${API_BASE}/jobPosts/keyword/${encodeURIComponent(keyword)}`
          : `${API_BASE}/jobPosts`

        const response = await fetch(endpoint, {
          signal: controller.signal,
          headers: authHeader ? { Authorization: authHeader } : undefined,
        })

        if (!response.ok) {
          throw new Error(`Request failed with status ${response.status}`)
        }

        const data = await response.json()
        setJobs(Array.isArray(data) ? data : [])
      } catch (err) {
        if (err.name !== 'AbortError') {
          setError('Unable to load jobs. Make sure backend is running on port 8080.')
        }
      } finally {
        setLoading(false)
      }
    }

    const debounceId = setTimeout(loadJobs, 250)

    return () => {
      clearTimeout(debounceId)
      controller.abort()
    }
  }, [search])

  return (
    <section className="page-wrap">
      <header className="hero">
        <p className="eyebrow">Jobs</p>
        <h1>Job Board</h1>
        <p className="subtitle">Only essential details are shown.</p>
      </header>

      <section className="toolbar" aria-label="Job filters">
        <input
          type="search"
          placeholder="Search by job profile"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />
        <span className="count">{jobs.length} jobs</span>
      </section>

      {loading && <p className="status">Loading jobs...</p>}
      {error && !loading && <p className="status error">{error}</p>}

      {!loading && !error && (
        <section className="grid" aria-live="polite">
          {jobs.map((job) => (
            <article className="card" key={job.postId}>
              <div className="card-head">
                <h2>{job.postProfile}</h2>
              </div>
              <p>{job.postDesc}</p>
              <div className="chips">
                {(job.postTechStack ?? []).map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>
            </article>
          ))}
          {jobs.length === 0 && (
            <p className="status">No jobs match your search.</p>
          )}
        </section>
      )}
    </section>
  )
}

export default JobsPage
