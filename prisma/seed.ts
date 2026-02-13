import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  // Create plans
  const existingPlans = await prisma.plan.count();
  
  if (existingPlans === 0) {
    await prisma.plan.createMany({
      data: [
        {
          name: 'free',
          price: 0,
          credits: 100,
          features: JSON.stringify([
            '100 credits/month',
            'GPT-3.5 & Gemini Pro',
            '5 projects',
            'Community support',
            'Standard generation speed'
          ]),
          isPopular: false
        },
        {
          name: 'pro',
          price: 29,
          credits: 1000,
          features: JSON.stringify([
            '1000 credits/month',
            'All AI models (GPT-4, Claude 3, Gemini)',
            'Unlimited projects',
            'Priority support',
            'Fast generation speed',
            'Advanced features',
            'API access'
          ]),
          isPopular: true
        },
        {
          name: 'enterprise',
          price: 99,
          credits: 5000,
          features: JSON.stringify([
            '5000 credits/month',
            'All AI models',
            'Unlimited projects',
            '24/7 priority support',
            'Fastest generation speed',
            'All advanced features',
            'API access',
            'Custom integrations',
            'Dedicated support'
          ]),
          isPopular: false
        }
      ]
    });

    console.log('Created plans successfully!');
  }

  console.log('Database seeded successfully!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
