import { currentUser } from '@clerk/nextjs/server';
import { db } from './db';

export async function getOrCreateUser() {
  const clerkUser = await currentUser();
  
  if (!clerkUser) {
    return null;
  }

  const existingUser = await db.user.findUnique({
    where: { clerkId: clerkUser.id }
  });

  if (existingUser) {
    return existingUser;
  }

  // Create new user
  const newUser = await db.user.create({
    data: {
      clerkId: clerkUser.id,
      email: clerkUser.emailAddresses[0]?.emailAddress || '',
      name: `${clerkUser.firstName || ''} ${clerkUser.lastName || ''}`.trim() || null,
      image: clerkUser.imageUrl,
      credits: 100,
      plan: 'free'
    }
  });

  return newUser;
}

export async function getCurrentUser() {
  const clerkUser = await currentUser();
  
  if (!clerkUser) {
    return null;
  }

  return db.user.findUnique({
    where: { clerkId: clerkUser.id }
  });
}

export async function deductCredits(userId: string, amount: number) {
  const user = await db.user.findUnique({
    where: { id: userId }
  });

  if (!user || user.credits < amount) {
    return { success: false, error: 'Insufficient credits' };
  }

  await db.user.update({
    where: { id: userId },
    data: { credits: user.credits - amount }
  });

  return { success: true };
}
