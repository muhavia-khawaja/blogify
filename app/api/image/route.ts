import { NextResponse } from 'next/server'
import OpenAI from 'openai'
import { v2 as cloudinary } from 'cloudinary'
import prisma from '@/prisma/script'

export const runtime = 'nodejs'
export const maxDuration = 120

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
})

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
})

interface RequestBody {
  articleId?: string
}

function uploadToCloudinary(
  buffer: Buffer,
  publicId: string,
): Promise<{
  secure_url: string
  public_id: string
}> {
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      {
        folder: 'education/articles',
        public_id: publicId,
        resource_type: 'image',
        format: 'png',
        overwrite: true,
        invalidate: true,
      },
      (error, result) => {
        if (error) {
          reject(error)
          return
        }

        if (!result?.secure_url) {
          reject(new Error('Cloudinary did not return an image URL'))
          return
        }

        resolve({
          secure_url: result.secure_url,
          public_id: result.public_id,
        })
      },
    )

    stream.end(buffer)
  })
}

function cleanText(value: string | null | undefined, maxLength: number) {
  if (!value) return ''

  return value
    .replace(/<[^>]*>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, maxLength)
}

function createPublicId(title: string, articleId: string) {
  const slug = title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80)

  return `${slug || 'article'}-${articleId}`
}

export async function POST(request: Request) {
  try {
    if (!process.env.OPENAI_API_KEY) {
      return NextResponse.json(
        {
          success: false,
          error: 'OPENAI_API_KEY is not configured.',
        },
        { status: 500 },
      )
    }

    if (
      !process.env.CLOUDINARY_NAME ||
      !process.env.CLOUDINARY_API_KEY ||
      !process.env.CLOUDINARY_API_SECRET
    ) {
      return NextResponse.json(
        {
          success: false,
          error: 'Cloudinary environment variables are not configured.',
        },
        { status: 500 },
      )
    }

    const body = (await request.json()) as RequestBody

    const articleId = body.articleId?.trim()

    if (!articleId) {
      return NextResponse.json(
        {
          success: false,
          error: 'Article ID is required.',
        },
        { status: 400 },
      )
    }

    const article = await prisma.article.findUnique({
      where: {
        id: articleId,
      },
      select: {
        id: true,
        title: true,
        short_desc: true,
        long_desc: true,
        tags: true,
        image: true,
        category: {
          select: {
            title: true,
          },
        },
      },
    })

    if (!article) {
      return NextResponse.json(
        {
          success: false,
          error: 'Article not found.',
        },
        { status: 404 },
      )
    }

    const title = cleanText(article.title, 200)

    const shortDescription = cleanText(article.short_desc, 500)

    const content = cleanText(article.long_desc, 1500)

    const category = cleanText(article.category?.title, 100)

    const tags = Array.isArray(article.tags)
      ? article.tags
          .map((tag) => cleanText(tag, 50))
          .filter(Boolean)
          .slice(0, 10)
          .join(', ')
      : ''

    const prompt = `
Create a premium, cinematic editorial article banner for Education With Hamza.

ARTICLE INFORMATION:
Website: Education With Hamza
Article Title: "${title}"
Category: "${category || 'General'}"
Short Description: "${shortDescription}"
Article Content: "${content}"
Tags: "${tags}"

CREATIVE DIRECTION:

Create a visually striking, professionally art-directed editorial banner inspired by premium sports documentaries, magazine covers, and high-end digital publications.

IMPORTANT: Every article must have its OWN unique visual identity.
Analyze the article title, category, description, and content before deciding the composition.

1. VISUAL STORYTELLING
- Identify the main subject of the article.
- Make that subject the visual centerpiece.
- Use layered compositions, foreground and background elements.
- Use multiple visual elements when they genuinely strengthen the story.
- Create depth through dramatic lighting, shadows, atmospheric effects, and subtle textures.
- Avoid generic stock-photo compositions.

2. CATEGORY-SPECIFIC ART DIRECTION

Adapt the visual design according to the article:

Education:
Books, classrooms, graduation environments, study materials, academic achievements.

Science:
Scientific experiments, molecular structures, futuristic laboratories, scientific concepts.

Technology:
Modern devices, artificial intelligence, computers, futuristic environments, digital innovation.

Sports:
Athletes, stadiums, action moments, dramatic sports photography, multiple visual perspectives.

History:
Historical environments, monuments, archival-inspired imagery, cinematic atmosphere.

Biography:
A strong central portrait or relevant subject, supporting visual moments, dramatic storytelling.

News and Current Affairs:
Relevant real-world environments, documentary-style imagery, visual storytelling.

Mathematics:
Geometric structures, mathematical symbols, equations, diagrams and abstract mathematical concepts.

Physics:
Energy, motion, experiments, particles, space, scientific instruments.

Biology:
Detailed natural environments, cells, anatomy, wildlife and biological structures.

Chemistry:
Laboratory environments, molecular models, chemical reactions and scientific equipment.

For other categories, intelligently determine the most suitable visual direction.

3. COMPOSITION AND DESIGN
- Wide landscape banner, 16:9 composition.
- Premium magazine-cover-level art direction.
- Strong visual hierarchy.
- Dramatic cinematic lighting.
- Rich contrast and sophisticated color grading.
- Beautiful depth, realistic shadows and atmospheric backgrounds.
- Carefully balanced foreground and background.
- Use a powerful central composition with space for typography.
- Professional 4K-quality appearance.

4. TYPOGRAPHY
- Display the article title prominently when appropriate.
- Use bold, premium editorial typography.
- Highlight important words using a contrasting accent color.
- Combine large uppercase typography with smaller supporting text.
- Typography must be clean, correctly spelled and readable.
- Never invent additional headlines, dates, statistics or captions.
- Do not use the website name as a logo.

5. COLOR DIRECTION
Choose colors based on the article subject.
Use sophisticated combinations such as:
- Black and gold for premium, dramatic stories.
- Deep blue and cyan for technology and science.
- Emerald and natural tones for biology.
- Red, black and white for sports.
- Warm cinematic tones for history and biographies.

Do not force the same color palette on every article.

6. QUALITY REQUIREMENTS
- Professional editorial photography or polished cinematic illustration.
- Realistic subjects and proportions.
- Detailed textures.
- High-end visual effects without excessive decoration.
- No unnecessary objects.
- No random text.
- No watermarks.
- No fake logos.
- No unrelated people or objects.
- No generic educational stock-photo appearance.

FINAL OBJECTIVE:

Create a visually unforgettable, premium editorial banner that communicates the article's story immediately.

The design should feel individually created for this specific article, not generated from a repetitive template.

The result must be suitable as the featured banner of a professional educational and informational publication.
`

    const imageResponse = await openai.images.generate({
      model: 'gpt-image-2.6-flare',
      prompt,
      size: '1536x1024',
      quality: 'medium',
      output_format: 'png',
    })

    const imageData = imageResponse.data?.[0]?.b64_json

    if (!imageData) {
      console.error('OpenAI image response:', imageResponse)

      return NextResponse.json(
        {
          success: false,
          error: 'OpenAI did not return an image.',
        },
        { status: 500 },
      )
    }

    const imageBuffer = Buffer.from(imageData, 'base64')

    if (!imageBuffer.length) {
      return NextResponse.json(
        {
          success: false,
          error: 'Generated image is empty.',
        },
        { status: 500 },
      )
    }

    const publicId = createPublicId(article.title, article.id)

    const cloudinaryResult = await uploadToCloudinary(imageBuffer, publicId)

    const updatedArticle = await prisma.article.update({
      where: {
        id: article.id,
      },
      data: {
        image: cloudinaryResult.secure_url,
        updatedAt: new Date(),
      },
      select: {
        id: true,
        title: true,
        image: true,
      },
    })

    return NextResponse.json({
      success: true,
      message: 'Image generated, uploaded and attached successfully.',
      article: updatedArticle,
      image: cloudinaryResult.secure_url,
      publicId: cloudinaryResult.public_id,
    })
  } catch (error) {
    console.error('IMAGE GENERATION ERROR:', error)

    let message = 'Failed to generate article image.'

    if (error instanceof Error) {
      message = error.message
    }

    return NextResponse.json(
      {
        success: false,
        error: message,
      },
      { status: 500 },
    )
  }
}
