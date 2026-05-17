import { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

// Get User Profile
export const getMyProfile = async (req: Request, res: Response) => {
  try {
    // Mock user ID from middleware
    const userId = (req as any).user?.id || 'mock-user-id';

    const profile = await prisma.profile.findUnique({
      where: { userId },
      include: { user: true }
    });

    if (!profile) return res.status(404).json({ message: 'Profile not found' });

    res.status(200).json({ profile });
  } catch (error) {
    res.status(500).json({ message: 'Internal server error' });
  }
};

// Update User Profile
export const updateProfile = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user?.id || 'mock-user-id';
    const updateData = req.body;

    const profile = await prisma.profile.update({
      where: { userId },
      data: updateData
    });

    res.status(200).json({ message: 'Profile updated', profile });
  } catch (error) {
    res.status(500).json({ message: 'Internal server error' });
  }
};

// Search Profiles
export const searchProfiles = async (req: Request, res: Response) => {
  try {
    const { minAge, maxAge, religion, location } = req.query;
    
    // Construct Prisma where clause based on query filters
    const whereClause: any = {};
    
    if (religion) whereClause.religion = String(religion);
    if (location) whereClause.workLocation = { contains: String(location), mode: 'insensitive' };
    
    if (minAge || maxAge) {
      const today = new Date();
      if (maxAge) {
        const minDate = new Date(today.getFullYear() - Number(maxAge), today.getMonth(), today.getDate());
        whereClause.dateOfBirth = { gte: minDate };
      }
      if (minAge) {
        const maxDate = new Date(today.getFullYear() - Number(minAge), today.getMonth(), today.getDate());
        whereClause.dateOfBirth = { ...whereClause.dateOfBirth, lte: maxDate };
      }
    }

    const profiles = await prisma.profile.findMany({
      where: whereClause,
      take: 20,
    });

    res.status(200).json({ profiles });
  } catch (error) {
    res.status(500).json({ message: 'Internal server error' });
  }
};

// Mock Payment Webhook
export const mockPaymentWebhook = async (req: Request, res: Response) => {
  // Simulates receiving a success webhook from Stripe/Razorpay
  console.log('Received Mock Payment Event:', req.body);
  res.status(200).json({ received: true });
};
