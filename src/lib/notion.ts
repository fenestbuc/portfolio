import { Client } from '@notionhq/client';
import { data as staticData } from '../data';
import { unstable_cache } from 'next/cache';

// Initialize Notion Client (fails gracefully if no API key is provided)
const notion = new Client({
  auth: process.env.NOTION_API_KEY || 'dummy_key',
});

const DATABASE_ID = process.env.NOTION_DATABASE_ID;

const fetchProjectsFromNotion = async () => {
  if (!process.env.NOTION_API_KEY || !DATABASE_ID) {
    console.log("NOTION_API_KEY or NOTION_DATABASE_ID missing. Falling back to static data.");
    return staticData.projects;
  }

  try {
    // @ts-ignore
    const response = await notion.databases.query({
      database_id: DATABASE_ID,
      filter: {
        property: 'Type',
        select: {
          equals: 'Project'
        }
      },
      sorts: [
        {
          property: 'Order',
          direction: 'ascending',
        },
      ],
    });

    return response.results.map((page: any) => ({
      name: page.properties.Name.title[0]?.plain_text || 'Untitled',
      description: page.properties.Description.rich_text[0]?.plain_text || '',
      tags: page.properties.Tags.multi_select.map((tag: any) => tag.name),
      size: page.properties.Size?.select?.name || 'square',
      image: page.properties.Image?.url || null,
      link: page.properties.Link?.url || null,
    }));
  } catch (error) {
    console.error("Failed to fetch from Notion:", error);
    return staticData.projects; // Fallback
  }
};

export const getProjects = unstable_cache(
  fetchProjectsFromNotion,
  ['projects-data'],
  { revalidate: 3600 }
);

const fetchEssaysFromNotion = async () => {
  if (!process.env.NOTION_API_KEY || !DATABASE_ID) {
    return staticData.essays;
  }

  try {
    // @ts-ignore
    const response = await notion.databases.query({
      database_id: DATABASE_ID,
      filter: {
        property: 'Type',
        select: {
          equals: 'Essay'
        }
      },
      sorts: [
        {
          property: 'Date',
          direction: 'descending',
        },
      ],
    });

    return response.results.map((page: any) => ({
      title: page.properties.Name.title[0]?.plain_text || 'Untitled',
      description: page.properties.Description.rich_text[0]?.plain_text || '',
      link: page.properties.Link?.url || '#',
      date: page.properties.Date?.date?.start || 'Recent',
    }));
  } catch (error) {
    console.error("Failed to fetch from Notion:", error);
    return staticData.essays; // Fallback
  }
};

export const getEssays = unstable_cache(
  fetchEssaysFromNotion,
  ['essays-data'],
  { revalidate: 3600 }
);