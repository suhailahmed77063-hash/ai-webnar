import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { getCurrentUser, deductCredits } from '@/lib/auth';

const DEPLOY_CREDITS = 10;

export async function POST(request: NextRequest) {
  try {
    const user = await getCurrentUser();
    
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    
    const body = await request.json();
    const { projectId } = body;

    if (!projectId) {
      return NextResponse.json({ error: 'Project ID is required' }, { status: 400 });
    }

    // Verify project ownership
    const project = await db.project.findUnique({
      where: { id: projectId },
      include: { files: true }
    });

    if (!project) {
      return NextResponse.json({ error: 'Project not found' }, { status: 404 });
    }

    if (project.userId !== user.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 403 });
    }

    if (user.credits < DEPLOY_CREDITS) {
      return NextResponse.json({ 
        error: `Insufficient credits. Deployment requires ${DEPLOY_CREDITS} credits.` 
      }, { status: 400 });
    }

    // Create deployment record
    const deployment = await db.deployment.create({
      data: {
        projectId,
        status: 'deploying'
      }
    });

    // Simulate deployment process
    await new Promise(resolve => setTimeout(resolve, 2000));

    // Generate deployment URL
    const slug = project.name.toLowerCase().replace(/\s+/g, '-');
    const deployUrl = `https://${slug}-${project.id.substring(0, 8)}.vercel.app`;

    // Update deployment
    await db.deployment.update({
      where: { id: deployment.id },
      data: {
        status: 'success',
        url: deployUrl
      }
    });

    // Deduct credits
    await deductCredits(user.id, DEPLOY_CREDITS);

    // Log usage
    await db.usageLog.create({
      data: {
        action: 'deploy',
        creditsUsed: DEPLOY_CREDITS,
        userId: user.id
      }
    });

    return NextResponse.json({
      success: true,
      url: deployUrl,
      deployment: {
        id: deployment.id,
        status: 'success',
        url: deployUrl
      }
    });
  } catch (error) {
    console.error('Deployment failed:', error);
    return NextResponse.json({ error: 'Deployment failed' }, { status: 500 });
  }
}
