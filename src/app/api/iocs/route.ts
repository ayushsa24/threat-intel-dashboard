import { NextResponse } from 'next/server'

export async function GET() {
  const apiKey = process.env.ABUSEIPDB_KEY
  if (!apiKey) {
    console.error('Missing ABUSEIPDB_KEY')
    return NextResponse.json({ error: 'Missing API key' }, { status: 500 })
  }

  try {
    const res = await fetch('https://api.abuseipdb.com/api/v2/blacklist', {
      headers: {
        Key: apiKey,
        Accept: 'application/json',
      },
    })

    if (!res.ok) {
      console.error('AbuseIPDB fetch failed:', res.status)
      return NextResponse.json({ error: 'Failed to fetch IOCs' }, { status: res.status })
    }

    const data = await res.json()

    if (!Array.isArray(data.data)) {
      console.error('Invalid response format:', data)
      return NextResponse.json({ error: 'Invalid IOC format' }, { status: 500 })
    }

    return NextResponse.json({ iocs: data.data })
  } catch (err) {
    console.error('API error:', err)
    return NextResponse.json({ error: 'Unexpected error' }, { status: 500 })
  }
}