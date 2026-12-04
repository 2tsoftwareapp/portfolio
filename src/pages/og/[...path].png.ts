import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { getLangFromId, stripLangFromId } from '@/lib/i18n';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import satori from 'satori';
import { CANONICAL_SITE_URL } from '@/lib/config';

const OG_SITE_LABEL = new URL(CANONICAL_SITE_URL).hostname;
const OG_FONT_FAMILY = 'KaTeX Typewriter';

export const prerender = true;

const fontDataPromise = readFile(
  join(process.cwd(), 'node_modules/katex/dist/fonts/KaTeX_Typewriter-Regular.ttf')
);

export async function getStaticPaths() {
  const blogPosts = await getCollection('blog', ({ data, id }) => data.published === true && getLangFromId(id) === 'en');
  const journalPosts = await getCollection('journal', ({ id }) => getLangFromId(id) === 'en');

  const paths = [
    ...blogPosts.map((post) => ({
      params: { path: `blog/${stripLangFromId(post.id)}` },
      props: { title: post.data.title, description: post.data.description, type: 'BLOG_POST' },
    })),
    ...journalPosts.map((post) => ({
      params: { path: `journal/${stripLangFromId(post.id)}` },
      props: { title: post.data.title, description: post.data.summary || '', type: 'ENGINEERING_LOG' },
    })),
  ];

  return paths;
}

export const GET: APIRoute = async ({ props }) => {
  const { title, description, type } = props as { title: string; description: string; type: string };

  const fontData = await fontDataPromise;

  const svg = await satori(
    // @ts-expect-error Satori intrinsic element object
    {
      type: 'div',
      props: {
        style: {
          height: '100%',
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-start',
          justifyContent: 'center',
          backgroundColor: '#09090b', // zinc-950
          backgroundImage: 'radial-gradient(circle at 25px 25px, #27272a 2px, transparent 0)',
          backgroundSize: '50px 50px',
          padding: '80px',
          fontFamily: OG_FONT_FAMILY,
        },
        children: [
          // Border accent
          {
            type: 'div',
            props: {
              style: {
                position: 'absolute',
                top: 0,
                left: 0,
                bottom: 0,
                width: '12px',
                backgroundColor: type === 'BLOG_POST' ? '#3b82f6' : '#10b981',
              }
            }
          },
          // Header info
          {
            type: 'div',
            props: {
              style: {
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                marginBottom: '40px',
              },
              children: [
                {
                  type: 'div',
                  props: {
                    style: {
                      padding: '6px 12px',
                      backgroundColor: type === 'BLOG_POST' ? 'rgba(59, 130, 246, 0.1)' : 'rgba(16, 185, 129, 0.1)',
                      border: `1px solid ${type === 'BLOG_POST' ? 'rgba(59, 130, 246, 0.3)' : 'rgba(16, 185, 129, 0.3)'}`,
                      borderRadius: '6px',
                      color: type === 'BLOG_POST' ? '#60a5fa' : '#34d399',
                      fontSize: '20px',
                      fontWeight: 'bold',
                      textTransform: 'uppercase',
                      letterSpacing: '0.1em',
                    },
                    children: type,
                  }
                }
              ]
            }
          },
          // Title
          {
            type: 'div',
            props: {
              style: {
                fontSize: '72px',
                fontWeight: 'bold',
                color: '#ffffff',
                lineHeight: '1.1',
                marginBottom: '24px',
                maxWidth: '900px',
              },
              children: title,
            }
          },
          // Description
          {
            type: 'div',
            props: {
              style: {
                fontSize: '32px',
                color: '#a1a1aa', // zinc-400
                lineHeight: '1.4',
                maxWidth: '800px',
                marginBottom: '60px',
              },
              children: description.length > 150 ? description.substring(0, 150) + '...' : description,
            }
          },
          // Footer
          {
            type: 'div',
            props: {
              style: {
                display: 'flex',
                alignItems: 'center',
                marginTop: 'auto',
                width: '100%',
              },
              children: [
                {
                  type: 'div',
                  props: {
                    style: {
                      display: 'flex',
                      flexDirection: 'column',
                    },
                    children: [
                      {
                        type: 'span',
                        props: {
                          style: {
                            color: '#ffffff',
                            fontSize: '28px',
                            fontWeight: 'bold',
                          },
                          children: 'Dao Quang Truong',
                        }
                      },
                      {
                        type: 'span',
                        props: {
                          style: {
                            color: '#71717a',
                            fontSize: '20px',
                          },
                          children: OG_SITE_LABEL,
                        }
                      }
                    ]
                  }
                },
                // Keep OG generation self-contained; remote image fetches are not reliable at build time.
                {
                    type: 'div',
                    props: {
                        style: {
                            marginLeft: 'auto',
                            width: '80px',
                            height: '80px',
                            borderRadius: '40px',
                            border: '4px solid #27272a',
                            display: 'flex',
                            overflow: 'hidden'
                        },
                        children: [
                            {
                                type: 'span',
                                props: {
                                    style: {
                                      color: '#ffffff',
                                      fontSize: '28px',
                                      fontWeight: 'bold',
                                    },
                                    children: 'DQ',
                                }
                            }
                        ]
                    }
                }
              ]
            }
          }
        ]
      }
    },
    {
      width: 1200,
      height: 630,
      fonts: [
        {
          name: OG_FONT_FAMILY,
          data: fontData,
          style: 'normal',
        },
      ],
    }
  );

  // Native addon. Loaded only while Node prerenders these PNGs, not by the Worker graph.
  const { Resvg } = await import(/* @vite-ignore */ '@resvg/resvg-js');
  const resvg = new Resvg(svg, {
    fitTo: {
      mode: 'width',
      value: 1200,
    },
  });

  const pngData = resvg.render();
  const pngBuffer = pngData.asPng();

  return new Response(new Uint8Array(pngBuffer), {
    headers: {
      'Content-Type': 'image/png',
      'Cache-Control': 'public, max-age=31536000, immutable',
    },
  });
};
