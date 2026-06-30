import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

function metadata(value: Record<string, unknown>) {
  return JSON.stringify(value);
}

async function main() {
  const academy = await prisma.academy.upsert({
    where: { slug: "matriz" },
    update: {
      phone: "(11) 3333-4444",
      instagram: "@equipejjmatriz",
      address: "Rua do Tatame, 100 - Sao Paulo/SP"
    },
    create: {
      name: "Equipe Jiu-Jitsu Matriz",
      slug: "matriz",
      phone: "(11) 3333-4444",
      instagram: "@equipejjmatriz",
      address: "Rua do Tatame, 100 - Sao Paulo/SP",
      users: {
        create: {
          name: "Admin",
          email: "admin@academia.local",
          passwordHash: "dev-only-change-me",
          role: "ADMIN"
        }
      }
    }
  });

  await prisma.user.upsert({
    where: { email: "admin@academia.local" },
    update: { academyId: academy.id, role: "ADMIN" },
    create: {
      academyId: academy.id,
      name: "Admin",
      email: "admin@academia.local",
      passwordHash: "dev-only-change-me",
      role: "ADMIN"
    }
  });

  const now = Date.now();
  const leads = [
    {
      id: "lead_carlos_seed",
      name: "Carlos Silva",
      age: 28,
      phone: "(11) 99999-0000",
      source: "INSTAGRAM",
      status: "AULA_AGENDADA",
      mainGoal: "Melhorar condicionamento e aprender defesa pessoal",
      interestReason: "Viu videos da academia no Instagram",
      previousExperience: "Nunca treinou",
      physicalLimitation: "Nenhuma",
      availability: "Noite",
      expectation: "Entender se consegue acompanhar a turma iniciante",
      questions: "Precisa comprar kimono para a primeira aula?",
      notes: "Contato responsivo.",
      scheduledAt: new Date(now + 2 * 24 * 60 * 60 * 1000)
    },
    {
      id: "lead_mariana_seed",
      name: "Mariana Costa",
      age: 34,
      phone: "(11) 98888-1111",
      source: "WHATSAPP",
      status: "AULA_REALIZADA",
      mainGoal: "Voltar a praticar atividade fisica",
      interestReason: "Recebeu contato pelo WhatsApp da recepcao",
      previousExperience: "Treinou judo quando crianca",
      physicalLimitation: "Dor leve no joelho direito",
      availability: "Manha",
      expectation: "Ambiente seguro para iniciantes",
      questions: "Ha turma feminina?",
      notes: "Gostou da aula experimental.",
      scheduledAt: new Date(now - 3 * 24 * 60 * 60 * 1000),
      attended: true
    },
    {
      id: "lead_roberto_seed",
      name: "Roberto Lima",
      age: 41,
      phone: "(11) 97777-2222",
      source: "INDICACAO",
      status: "MATRICULADO",
      mainGoal: "Treinar com o filho adolescente",
      interestReason: "Indicacao de aluno ativo",
      previousExperience: "Sem experiencia",
      physicalLimitation: "Nenhuma",
      availability: "Sabado",
      expectation: "Plano familiar",
      questions: "Pode fazer aula junto com o filho?",
      notes: "Convertido apos follow-up pos-aula.",
      scheduledAt: new Date(now - 10 * 24 * 60 * 60 * 1000),
      attended: true,
      followUp: {
        type: "CONVERSAO",
        message: "Apresentado plano mensal familiar.",
        response: "Confirmou matricula.",
        sentAt: new Date(now - 8 * 24 * 60 * 60 * 1000)
      }
    },
    {
      id: "lead_ana_seed",
      name: "Ana Pereira",
      age: 22,
      phone: "(11) 96666-3333",
      source: "PRESENCIAL",
      status: "FORMULARIO_RESPONDIDO",
      mainGoal: "Aprender defesa pessoal",
      interestReason: "Passou em frente a academia",
      previousExperience: "Muay Thai por seis meses",
      physicalLimitation: "Nenhuma",
      availability: "Tarde",
      expectation: "Conhecer metodologia",
      questions: "Qual valor da mensalidade?",
      notes: "Aguardando agendamento da aula."
    }
  ];

  for (const leadData of leads) {
    const lead = await prisma.lead.upsert({
      where: { id: leadData.id },
      update: {},
      create: {
        id: leadData.id,
        academyId: academy.id,
        name: leadData.name,
        age: leadData.age,
        phone: leadData.phone,
        source: leadData.source,
        status: leadData.status,
        mainGoal: leadData.mainGoal,
        interestReason: leadData.interestReason,
        previousExperience: leadData.previousExperience,
        physicalLimitation: leadData.physicalLimitation,
        availability: leadData.availability,
        expectation: leadData.expectation,
        questions: leadData.questions,
        notes: leadData.notes,
        answers: {
          create: [
            { questionKey: "mainGoal", questionText: "Objetivo principal", answer: leadData.mainGoal },
            { questionKey: "interestReason", questionText: "Motivo do interesse", answer: leadData.interestReason },
            { questionKey: "previousExperience", questionText: "Experiencia previa", answer: leadData.previousExperience },
            { questionKey: "availability", questionText: "Disponibilidade", answer: leadData.availability }
          ]
        },
        events: {
          create: {
            type: "LEAD_CREATED",
            description: "Lead criado pelo seed inicial",
            metadata: metadata({ source: leadData.source })
          }
        }
      }
    });

    if (leadData.scheduledAt) {
      await prisma.trialClass.upsert({
        where: { leadId: lead.id },
        update: {
          scheduledAt: leadData.scheduledAt,
          attended: leadData.attended ?? false
        },
        create: {
          leadId: lead.id,
          scheduledAt: leadData.scheduledAt,
          attended: leadData.attended ?? false,
          teacherNotes: leadData.attended ? "Boa adaptacao na turma iniciante." : null
        }
      });
    }

    if (leadData.followUp) {
      const existingFollowUp = await prisma.followUp.findFirst({
        where: { leadId: lead.id, type: leadData.followUp.type }
      });

      if (!existingFollowUp) {
        await prisma.followUp.create({
          data: {
            leadId: lead.id,
            type: leadData.followUp.type,
            message: leadData.followUp.message,
            response: leadData.followUp.response,
            sentAt: leadData.followUp.sentAt
          }
        });
      }
    }
  }
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
