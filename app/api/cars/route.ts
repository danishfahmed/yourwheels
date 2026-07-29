import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

// ---------------- 1. FETCH ALL CAR LISTINGS ----------------
export async function GET() {
  try {
    const listings = await prisma.carListing.findMany({
      where: { status: 'ACTIVE' },
      include: {
        images: true,
        user: {
          select: { name: true, phone: true },
        },
      },
      orderBy: { createdAt: 'desc' },
    });

    return NextResponse.json(listings, { status: 200 });
  } catch (error) {
    console.error('Error fetching car listings:', error);
    return NextResponse.json(
      { error: 'Failed to fetch car listings' },
      { status: 500 }
    );
  }
}

// ---------------- 2. CREATE A NEW CAR AD ----------------
export async function POST(request: Request) {
  try {
    const body = await request.json();

    const {
      title,
      price,
      city,
      area,
      make,
      model,
      year,
      variant,
      mileage,
      registeredIn,
      exteriorColor,
      description,
      features,
      sellerName,
      phone,
      images, // Array of image URLs
    } = body;

    // 1. Find or create the user posting the ad based on their phone number
    let user = await prisma.user.findUnique({
      where: { phone },
    });

    if (!user) {
      user = await prisma.user.create({
        data: {
          name: sellerName || 'Individual Seller',
          phone,
        },
      });
    }

    // 2. Save the car listing to Neon
    const newListing = await prisma.carListing.create({
      data: {
        title,
        price: parseInt(price),
        city,
        area: area || city,
        make,
        model,
        year: parseInt(year),
        variant,
        mileage: parseInt(mileage),
        registeredIn,
        exteriorColor,
        description,
        features: features || [],
        userId: user.id,
        // Insert linked image URLs
        images: {
          create: (images || []).map((url: string) => ({ url })),
        },
      },
      include: {
        images: true,
      },
    });

    return NextResponse.json(newListing, { status: 201 });
  } catch (error) {
    console.error('Error creating car listing:', error);
    return NextResponse.json(
      { error: 'Failed to save car listing to database' },
      { status: 500 }
    );
  }
}