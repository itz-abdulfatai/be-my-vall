import { NextRequest, NextResponse } from "next/server"
import bcrypt from "bcryptjs"
import { prisma } from "@/lib/db/prisma"
import { ErrorResponses, validateRequiredFields, isValidEmail } from "@/lib/utils/api-errors"
import { Prisma } from "@prisma/client"

export async function POST(request: NextRequest) {
  try {
    let body;
    try {
      body = await request.json();
    } catch {
      return ErrorResponses.badRequest('Invalid JSON in request body');
    }

    const { email, password, name, gender } = body

    // Validate required fields
    const validation = validateRequiredFields(
      { email, password, name, gender },
      ['email', 'password', 'name', 'gender']
    );

    if (!validation.isValid) {
      return ErrorResponses.validationError(
        'Missing required fields',
        { missing: validation.missing }
      );
    }

    // Validate email format
    if (!isValidEmail(email)) {
      return ErrorResponses.validationError('Invalid email address format');
    }

    // Validate password length
    if (password.length < 8) {
      return ErrorResponses.validationError('Password must be at least 8 characters long');
    }

    // Validate gender value
    const validGenders = ['male', 'female', 'other'];
    if (!validGenders.includes(gender)) {
      return ErrorResponses.validationError(
        'Invalid gender value',
        { validValues: validGenders }
      );
    }

    // Check if user already exists
    const existingUser = await prisma.user.findUnique({
      where: { email: email.toLowerCase().trim() },
    })

    if (existingUser) {
      return ErrorResponses.conflict('A user with this email address already exists');
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10)

    // Create user
    const user = await prisma.user.create({
      data: {
        email: email.toLowerCase().trim(),
        password: hashedPassword,
        name: name.trim(),
        gender,
      },
    })

    return NextResponse.json(
      {
        user: {
          id: user.id,
          email: user.email,
          name: user.name,
          gender: user.gender,
        },
      },
      { status: 201 }
    )
  } catch (error) {
    console.error("Signup error:", error)
    
    // Handle Prisma-specific errors
    if (error instanceof Prisma.PrismaClientKnownRequestError) {
      if (error.code === 'P2002') {
        return ErrorResponses.conflict('A user with this email address already exists');
      }
      return ErrorResponses.internalError('Database error occurred', {
        code: error.code
      });
    }

    return ErrorResponses.internalError('An error occurred during signup');
  }
}
