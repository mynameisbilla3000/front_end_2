import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  // Create districts
  const ranchi = await prisma.district.create({
    data: {
      name: 'Ranchi',
      state: 'Jharkhand'
    }
  })

  const jamshedpur = await prisma.district.create({
    data: {
      name: 'Jamshedpur',
      state: 'Jharkhand'
    }
  })

  const dhanbad = await prisma.district.create({
    data: {
      name: 'Dhanbad',
      state: 'Jharkhand'
    }
  })

  // Create sample users
  const user1 = await prisma.user.create({
    data: {
      clerkId: 'user_123',
      email: 'john.doe@example.com',
      firstName: 'John',
      lastName: 'Doe',
      imageUrl: 'https://lh3.googleusercontent.com/a-/AOh14Gh9z_jC_g-QxXj-i_jX_k_X_j_i_j_X_j_i_j_X_j_i_j_X_j_i/s96-c/photo.jpg',
      role: 'USER',
      district: ranchi.id
    }
  })

  const user2 = await prisma.user.create({
    data: {
      clerkId: 'user_456',
      email: 'jane.smith@example.com',
      firstName: 'Jane',
      lastName: 'Smith',
      role: 'USER',
      district: jamshedpur.id
    }
  })

  const districtHead = await prisma.user.create({
    data: {
      clerkId: 'head_789',
      email: 'head.ranchi@example.com',
      firstName: 'District',
      lastName: 'Head',
      role: 'DISTRICT_HEAD',
      district: ranchi.id
    }
  })

  // Create sample reports
  const report1 = await prisma.report.create({
    data: {
      title: 'Pothole on Main Road',
      description: 'A large and dangerous pothole has formed on the main road, causing traffic issues and potential damage to vehicles. It\'s been there for weeks and is getting worse.',
      category: 'POTHOLES',
      status: 'IN_PROGRESS',
      priority: 'HIGH',
      location: 'Ranchi, Jharkhand',
      latitude: 23.3441,
      longitude: 85.3096,
      imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAZNoqWzVOm79l349RM9FZLgW15qQpIQnvl0bVMHwtnz9UmJqiuUcMPsReJ_Nkg4MEgLQo2_wZcwL7bpqFlC3HCLp6Tpy3wKeuPAQS5E5ZSoUmK606wifxv6wmhfSJwOHosYqg6oRBWALX0tRHs9KdhT1qVZ5ji1EcNf5ySPQsc86VYe2mJ6bnprS0vZhjGLQRJyL5k51_uM-pd_SQttA0wiAcB_xGR2UrhPUBjB1YELiQC_09C9uSLT4exL_iaLhMUU0VD2fprZScB',
      cost: 5000,
      duration: 7,
      userId: user1.id,
      districtId: ranchi.id
    }
  })

  const report2 = await prisma.report.create({
    data: {
      title: 'Garbage Dump near Market',
      description: 'There\'s a huge pile of garbage near the main market that hasn\'t been cleaned for days. It\'s attracting pests and causing a foul smell in the area. Immediate action is needed.',
      category: 'TRASH',
      status: 'SUBMITTED',
      priority: 'MEDIUM',
      location: 'Jamshedpur, Jharkhand',
      latitude: 22.8046,
      longitude: 86.2029,
      imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAdW7J6xXvbOigwwUWjd6DeM9IlqrCtTKGZfsNZlNB9wPFijMbRF4_2I4oeMSmbfOU9I5bkYt3crbC1chRXtyv4so59moa1K37MslhmQecHk9bgHHi2l4GUqVbQ7F1X5bx0W1MFv3-kD0xrBUzpWAPz6M4OhttXKUxqB67KTZ6vMe1Vj8sPgUhLhurw4ImY4YJlwEzSLFBgLwgt3FqCJm2ZMNvxKtzFikKu4Ttnq3dtHA26UdokjOqoz4nAdgj-ZfS-yBm9QVIACUru',
      userId: user2.id,
      districtId: jamshedpur.id
    }
  })

  const report3 = await prisma.report.create({
    data: {
      title: 'Wall Defacement',
      description: 'Public property near the city park has been defaced with graffiti. This issue was reported and successfully resolved by the authorities within 48 hours. Great job by the team!',
      category: 'GRAFFITI',
      status: 'RESOLVED',
      priority: 'LOW',
      location: 'Dhanbad, Jharkhand',
      latitude: 23.7956,
      longitude: 86.4304,
      imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuASQTQr_c17n-FF_pfzOrVmaTTNw9mTBOlPsYDhwWMD7as6Oz5Ep374BVT2dAt8ciNYCbQHYi-SZo_AJLwgQYzdnlfW0ZGb7oZsJHOI6BYDe8yskMR9ziM8b6N_Qh9r6mBz08G04eV8T_afB6Vf9mkF0Q6FD0N9jyhH6w48md4RDiJYkgCEHL2fw4vLMRsd5H924RhvdQqsV2v0BMrn9T6nmNNQfC-fBizlfxwxDWQR5vrWJ-Tfi42z1qKZEVpUBJUYtQOY2MmplAJT',
      cost: 2000,
      duration: 2,
      userId: user1.id,
      districtId: dhanbad.id
    }
  })

  // Create some votes
  await prisma.vote.createMany({
    data: [
      { userId: user1.id, reportId: report1.id, type: 'UP' },
      { userId: user2.id, reportId: report1.id, type: 'UP' },
      { userId: user1.id, reportId: report2.id, type: 'UP' },
      { userId: user2.id, reportId: report3.id, type: 'UP' }
    ]
  })

  // Create some comments
  await prisma.comment.createMany({
    data: [
      {
        content: 'This pothole is really dangerous, I almost had an accident yesterday!',
        userId: user2.id,
        reportId: report1.id
      },
      {
        content: 'I\'ve reported this multiple times but no action taken yet.',
        userId: user1.id,
        reportId: report1.id
      },
      {
        content: 'The smell is unbearable, please fix this soon!',
        userId: user1.id,
        reportId: report2.id
      }
    ]
  })

  console.log('Database seeded successfully!')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
