import { NextResponse } from 'next/server';

export const revalidate = 3600; // Edge cache for 1 hour

export async function GET() {
  try {
    const res = await fetch('https://api.github.com/users/fenestbuc/events/public');
    if (!res.ok) throw new Error('Failed to fetch from GitHub');
    
    const rawEvents = await res.json();
    
    // Filter to PushEvents for clean UI presentation
    const pushEvents = rawEvents
      .filter((event: any) => event.type === 'PushEvent')
      .slice(0, 3)
      .map((event: any) => ({
        id: event.id,
        repo: event.repo.name,
        date: event.created_at,
        commits: event.payload.commits.length,
        message: event.payload.commits[0]?.message || 'Update',
      }));

    return NextResponse.json({ events: pushEvents });
  } catch (error) {
    console.error('GitHub API fetch failed', error);
    return NextResponse.json({ events: [] });
  }
}