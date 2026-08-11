import { PrismaClient, CompanyStatus, CompanyType, IcpStatus, Role } from "@prisma/client";
import { createHash } from "crypto";

const prisma = new PrismaClient();

function hashPassword(password: string): string {
  return createHash("sha256").update(password).digest("hex");
}

async function main() {
  console.log("🌱 Seeding database...");

  // Pipeline stages
  const stages = [
    { name: "Lead Identificado", slug: CompanyStatus.LEAD_IDENTIFIED, order: 1, color: "#94a3b8" },
    { name: "Investigado", slug: CompanyStatus.RESEARCHED, order: 2, color: "#64748b" },
    { name: "Invitación Enviada", slug: CompanyStatus.INVITATION_SENT, order: 3, color: "#6b7a46" },
    { name: "Conectado", slug: CompanyStatus.CONNECTED, order: 4, color: "#7c8f52" },
    { name: "Primer Mensaje", slug: CompanyStatus.FIRST_MESSAGE, order: 5, color: "#8fa55e" },
    { name: "Respondió", slug: CompanyStatus.RESPONDED, order: 6, color: "#a3b86a" },
    { name: "Formulario Enviado", slug: CompanyStatus.FORM_SENT, order: 7, color: "#b8cc7a" },
    { name: "Formulario Completado", slug: CompanyStatus.FORM_COMPLETED, order: 8, color: "#c8d88e" },
    { name: "Diagnóstico Realizado", slug: CompanyStatus.DIAGNOSIS_DONE, order: 9, color: "#d4e2a0" },
    { name: "Reunión Agendada", slug: CompanyStatus.MEETING_SCHEDULED, order: 10, color: "#e8f0c0" },
    { name: "Negociación", slug: CompanyStatus.NEGOTIATION, order: 11, color: "#f0c050" },
    { name: "Cliente Representado", slug: CompanyStatus.REPRESENTED_CLIENT, order: 12, color: "#22c55e" },
  ];

  for (const stage of stages) {
    await prisma.pipelineStage.upsert({
      where: { slug: stage.slug },
      update: {},
      create: stage,
    });
  }
  console.log("✅ Pipeline stages created");

  // Industries
  const industries = [
    {
      name: "Tecnología",
      subs: ["SaaS", "Fintech", "Healthtech", "Edtech", "Martech", "Ciberseguridad"],
    },
    {
      name: "Retail & Comercio",
      subs: ["E-commerce", "Moda", "Alimentos y Bebidas", "Electrónica"],
    },
    {
      name: "Servicios Profesionales",
      subs: ["Consultoría", "Legal", "Contabilidad", "RRHH"],
    },
    {
      name: "Manufactura",
      subs: ["Automotriz", "Textil", "Electrónica", "Alimentos"],
    },
    {
      name: "Salud",
      subs: ["Farmacéutica", "Dispositivos Médicos", "Clínicas", "Telemedicina"],
    },
    {
      name: "Educación",
      subs: ["Educación Superior", "K-12", "Capacitación Corporativa", "E-learning"],
    },
    {
      name: "Finanzas",
      subs: ["Banca", "Seguros", "Inversiones", "Pagos"],
    },
    {
      name: "Logística",
      subs: ["Transporte", "Almacenamiento", "Last-mile", "Cadena de Frío"],
    },
  ];

  for (const ind of industries) {
    const industry = await prisma.industry.upsert({
      where: { name: ind.name },
      update: {},
      create: { name: ind.name },
    });
    for (const sub of ind.subs) {
      await prisma.subIndustry.upsert({
        where: { name_industryId: { name: sub, industryId: industry.id } },
        update: {},
        create: { name: sub, industryId: industry.id },
      });
    }
  }
  console.log("✅ Industries created");

  // Admin user
  const admin = await prisma.user.upsert({
    where: { email: "admin@avantiacrm.com" },
    update: {},
    create: {
      name: "Admin Avantia",
      email: "admin@avantiacrm.com",
      password: hashPassword("Admin123!"),
      role: Role.ADMIN,
      isActive: true,
    },
  });

  // Commercial user
  const commercial = await prisma.user.upsert({
    where: { email: "comercial@avantiacrm.com" },
    update: {},
    create: {
      name: "Carlos Comercial",
      email: "comercial@avantiacrm.com",
      password: hashPassword("Comercial123!"),
      role: Role.COMMERCIAL,
      isActive: true,
    },
  });
  console.log("✅ Users created");

  // Sample companies
  const techIndustry = await prisma.industry.findFirst({ where: { name: "Tecnología" } });
  const leadStage = await prisma.pipelineStage.findFirst({ where: { slug: CompanyStatus.LEAD_IDENTIFIED } });
  const respondedStage = await prisma.pipelineStage.findFirst({ where: { slug: CompanyStatus.RESPONDED } });
  const meetingStage = await prisma.pipelineStage.findFirst({ where: { slug: CompanyStatus.MEETING_SCHEDULED } });

  const companies = [
    {
      name: "TechVentures MX",
      website: "https://techventures.mx",
      country: "México",
      city: "Ciudad de México",
      employeeCount: 120,
      estimatedRevenue: 5000000,
      avgContractValue: 50000,
      companyType: CompanyType.SMB,
      icp: IcpStatus.YES,
      strategicScore: 85,
      status: CompanyStatus.RESPONDED,
      stageId: respondedStage?.id,
      industryId: techIndustry?.id,
      ownerId: commercial.id,
    },
    {
      name: "Innovatech Solutions",
      website: "https://innovatech.io",
      country: "Colombia",
      city: "Bogotá",
      employeeCount: 45,
      estimatedRevenue: 2000000,
      avgContractValue: 30000,
      companyType: CompanyType.STARTUP,
      icp: IcpStatus.YES,
      strategicScore: 72,
      status: CompanyStatus.MEETING_SCHEDULED,
      stageId: meetingStage?.id,
      industryId: techIndustry?.id,
      ownerId: commercial.id,
    },
    {
      name: "Digital Commerce LAT",
      website: "https://digitalcommercelat.com",
      country: "Argentina",
      city: "Buenos Aires",
      employeeCount: 200,
      estimatedRevenue: 8000000,
      avgContractValue: 80000,
      companyType: CompanyType.MID_MARKET,
      icp: IcpStatus.POTENTIAL,
      strategicScore: 60,
      status: CompanyStatus.LEAD_IDENTIFIED,
      stageId: leadStage?.id,
      industryId: techIndustry?.id,
      ownerId: admin.id,
    },
  ];

  for (const comp of companies) {
    await prisma.company.create({ data: comp });
  }
  console.log("✅ Sample companies created");

  console.log("🎉 Seed completed successfully!");
  console.log("\n📋 Credentials:");
  console.log("   Admin:      admin@avantiacrm.com / Admin123!");
  console.log("   Comercial:  comercial@avantiacrm.com / Comercial123!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
