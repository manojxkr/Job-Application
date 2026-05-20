import { useState } from 'react'
import API_BASE from '../api'
import { getAuthHeader } from '../auth'

const emptyJob = {
  postId: '',
  postProfile: '',
  postDesc: '',
  reqExperience: '',
  postTechStack: '',
}

function EndpointPage() {
  const [message, setMessage] = useState('')
  const [newJob, setNewJob] = useState(emptyJob)
  const [updateJob, setUpdateJob] = useState(emptyJob)
  const [deleteId, setDeleteId] = useState('')
  const [lookupId, setLookupId] = useState('')
  const [lookupResult, setLookupResult] = useState(null)

  async function handleLoadSample() {
    setMessage('')

    const authHeader = getAuthHeader()

    const response = await fetch(`${API_BASE}/load`, {
      headers: authHeader ? { Authorization: authHeader } : undefined,
    })
    if (!response.ok) {
      setMessage(`Load failed: ${response.status}`)
      return
    }

    const info = await response.text()
    setMessage(info || 'Jobs loaded successfully')
  }

  function normalizeJob(formData) {
    return {
      postId: Number(formData.postId),
      postProfile: formData.postProfile.trim(),
      postDesc: formData.postDesc.trim(),
      reqExperience: Number(formData.reqExperience),
      postTechStack: formData.postTechStack
        .split(',')
        .map((item) => item.trim())
        .filter(Boolean),
    }
  }

  async function handleAdd(event) {
    event.preventDefault()
    setMessage('')

    const payload = normalizeJob(newJob)
    const authHeader = getAuthHeader()
    const response = await fetch(`${API_BASE}/jobPost`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...(authHeader ? { Authorization: authHeader } : {}),
      },
      body: JSON.stringify(payload),
    })

    if (!response.ok) {
      setMessage(`Add failed: ${response.status}`)
      return
    }

    setMessage('Added')
    setNewJob(emptyJob)
  }

  async function handleUpdate(event) {
    event.preventDefault()
    setMessage('')

    const payload = normalizeJob(updateJob)
    const authHeader = getAuthHeader()
    const response = await fetch(`${API_BASE}/jobPost`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        ...(authHeader ? { Authorization: authHeader } : {}),
      },
      body: JSON.stringify(payload),
    })

    if (!response.ok) {
      setMessage(`Update failed: ${response.status}`)
      return
    }

    await response.text()
    setMessage('Updated')
    setUpdateJob(emptyJob)
  }

  async function handleDelete(event) {
    event.preventDefault()
    setMessage('')

    if (!deleteId) {
      setMessage('Delete failed: provide postId')
      return
    }

    const authHeader = getAuthHeader()
    const response = await fetch(`${API_BASE}/jobPost/${Number(deleteId)}`, {
      method: 'DELETE',
      headers: authHeader ? { Authorization: authHeader } : undefined,
    })

    if (!response.ok) {
      setMessage(`Delete failed: ${response.status}`)
      return
    }

    await response.text()
    setMessage('Deleted')
    setDeleteId('')
  }

  async function handleLookup(event) {
    event.preventDefault()
    setLookupResult(null)
    setMessage('')

    if (!lookupId) {
      setMessage('Lookup failed: provide postId')
      return
    }

    const authHeader = getAuthHeader()
    const response = await fetch(`${API_BASE}/jobPost/${Number(lookupId)}`, {
      headers: authHeader ? { Authorization: authHeader } : undefined,
    })
    if (!response.ok) {
      setMessage(`Lookup failed: ${response.status}`)
      return
    }

    const data = await response.json()
    setLookupResult(data)
    setMessage('Found')
  }

  return (
    <section className="page-wrap">
      <header className="hero">
        <p className="eyebrow">Endpoints</p>
        <h1>Endpoint Checks</h1>
        <p className="subtitle">Run only required API checks.</p>
      </header>

      <section className="endpoint-panel">
        <p className="endpoint-note">Run endpoint checks from this single test console.</p>

        <div className="op-actions">
          <button type="button" onClick={handleLoadSample}>Load Sample Jobs</button>
        </div>

        <div className="ops-grid">
          <article className="op-card">
            <h3>GET by id</h3>
            <form className="endpoint-form compact" onSubmit={handleLookup}>
              <input
                type="number"
                placeholder="postId"
                value={lookupId}
                onChange={(event) => setLookupId(event.target.value)}
              />
              <button type="submit">Check</button>
            </form>

            {lookupResult && (
              <article className="lookup-card">
                <strong>{lookupResult.postProfile}</strong>
                <small>{lookupResult.postDesc}</small>
              </article>
            )}
          </article>

          <article className="op-card">
            <h3>POST add job</h3>
            <form className="endpoint-form" onSubmit={handleAdd}>
              <input
                type="number"
                placeholder="postId"
                value={newJob.postId}
                onChange={(event) => setNewJob({ ...newJob, postId: event.target.value })}
                required
              />
              <input
                type="text"
                placeholder="postProfile"
                value={newJob.postProfile}
                onChange={(event) =>
                  setNewJob({ ...newJob, postProfile: event.target.value })
                }
                required
              />
              <input
                type="text"
                placeholder="postDesc"
                value={newJob.postDesc}
                onChange={(event) => setNewJob({ ...newJob, postDesc: event.target.value })}
                required
              />
              <input
                type="number"
                placeholder="reqExperience"
                value={newJob.reqExperience}
                onChange={(event) =>
                  setNewJob({ ...newJob, reqExperience: event.target.value })
                }
                required
              />
              <input
                type="text"
                placeholder="postTechStack (comma separated)"
                value={newJob.postTechStack}
                onChange={(event) =>
                  setNewJob({ ...newJob, postTechStack: event.target.value })
                }
                required
              />
              <button type="submit">Add</button>
            </form>
          </article>

          <article className="op-card">
            <h3>PUT update job</h3>
            <form className="endpoint-form" onSubmit={handleUpdate}>
              <input
                type="number"
                placeholder="postId"
                value={updateJob.postId}
                onChange={(event) =>
                  setUpdateJob({ ...updateJob, postId: event.target.value })
                }
                required
              />
              <input
                type="text"
                placeholder="postProfile"
                value={updateJob.postProfile}
                onChange={(event) =>
                  setUpdateJob({ ...updateJob, postProfile: event.target.value })
                }
                required
              />
              <input
                type="text"
                placeholder="postDesc"
                value={updateJob.postDesc}
                onChange={(event) =>
                  setUpdateJob({ ...updateJob, postDesc: event.target.value })
                }
                required
              />
              <input
                type="number"
                placeholder="reqExperience"
                value={updateJob.reqExperience}
                onChange={(event) =>
                  setUpdateJob({ ...updateJob, reqExperience: event.target.value })
                }
                required
              />
              <input
                type="text"
                placeholder="postTechStack (comma separated)"
                value={updateJob.postTechStack}
                onChange={(event) =>
                  setUpdateJob({ ...updateJob, postTechStack: event.target.value })
                }
                required
              />
              <button type="submit">Update</button>
            </form>
          </article>

          <article className="op-card">
            <h3>DELETE job</h3>
            <form className="endpoint-form compact" onSubmit={handleDelete}>
              <input
                type="number"
                placeholder="postId"
                value={deleteId}
                onChange={(event) => setDeleteId(event.target.value)}
                required
              />
              <button type="submit" className="danger">Delete</button>
            </form>
          </article>
        </div>
      </section>

      {message && <p className="status">{message}</p>}
    </section>
  )
}

export default EndpointPage
