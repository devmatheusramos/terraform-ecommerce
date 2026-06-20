const {
  Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell,
  Header, Footer, AlignmentType, HeadingLevel, BorderStyle, WidthType,
  ShadingType, VerticalAlign, PageNumber, PageBreak, LevelFormat, ImageRun
} = require('docx');
const fs = require('fs');

const border = { style: BorderStyle.SINGLE, size: 1, color: "CCCCCC" };
const borders = { top: border, bottom: border, left: border, right: border };
const noBorder = { style: BorderStyle.NONE, size: 0, color: "FFFFFF" };
const noBorders = { top: noBorder, bottom: noBorder, left: noBorder, right: noBorder };

function cell(text, opts = {}) {
  return new TableCell({
    borders,
    width: { size: opts.width || 4680, type: WidthType.DXA },
    shading: opts.bg ? { fill: opts.bg, type: ShadingType.CLEAR } : undefined,
    margins: { top: 100, bottom: 100, left: 150, right: 150 },
    verticalAlign: VerticalAlign.CENTER,
    children: [new Paragraph({
      alignment: opts.center ? AlignmentType.CENTER : AlignmentType.LEFT,
      children: [new TextRun({
        text,
        bold: opts.bold || false,
        size: opts.size || 20,
        color: opts.color || "333333",
        font: "Arial",
      })]
    })]
  });
}

function heading1(text) {
  return new Paragraph({
    heading: HeadingLevel.HEADING_1,
    spacing: { before: 360, after: 160 },
    children: [new TextRun({ text, bold: true, size: 28, font: "Arial", color: "1A5276" })]
  });
}

function heading2(text) {
  return new Paragraph({
    heading: HeadingLevel.HEADING_2,
    spacing: { before: 240, after: 120 },
    children: [new TextRun({ text, bold: true, size: 24, font: "Arial", color: "1F618D" })]
  });
}

function para(text, opts = {}) {
  return new Paragraph({
    spacing: { before: 80, after: 80 },
    alignment: opts.center ? AlignmentType.CENTER : AlignmentType.LEFT,
    children: [new TextRun({
      text,
      size: opts.size || 22,
      font: "Arial",
      color: opts.color || "333333",
      bold: opts.bold || false,
      italics: opts.italic || false,
    })]
  });
}

function bullet(text) {
  return new Paragraph({
    numbering: { reference: "bullets", level: 0 },
    spacing: { before: 60, after: 60 },
    children: [new TextRun({ text, size: 22, font: "Arial", color: "333333" })]
  });
}

function divider(color = "1A5276") {
  return new Paragraph({
    border: { bottom: { style: BorderStyle.SINGLE, size: 6, color, space: 1 } },
    spacing: { before: 120, after: 120 },
    children: []
  });
}

function emptyLine(n = 1) {
  return Array.from({ length: n }, () =>
    new Paragraph({ spacing: { before: 0, after: 0 }, children: [] })
  );
}

// Diagrama como imagem
let diagImg = null;
const imgPath = "C:\\Users\\mathe\\Desktop\\diagrama.png";
if (fs.existsSync(imgPath)) {
  diagImg = fs.readFileSync(imgPath);
}

// Tenta pegar o PDF como imagem — se não tiver PNG, mostra placeholder
const children = [

  // ── CAPA ──
  ...emptyLine(4),
  new Paragraph({
    alignment: AlignmentType.CENTER,
    spacing: { before: 0, after: 200 },
    children: [new TextRun({ text: "BOOTCAMP ARQUITETO DE SOLUÇÕES", bold: true, size: 28, font: "Arial", color: "1A5276" })]
  }),
  new Paragraph({
    alignment: AlignmentType.CENTER,
    spacing: { before: 0, after: 120 },
    children: [new TextRun({ text: "Desafio Final", bold: true, size: 40, font: "Arial", color: "111111" })]
  }),
  new Paragraph({
    alignment: AlignmentType.CENTER,
    spacing: { before: 0, after: 80 },
    children: [new TextRun({ text: "Arquitetura AWS para E-commerce de Alta Disponibilidade", size: 26, font: "Arial", color: "555555", italics: true })]
  }),
  ...emptyLine(3),
  divider("1A5276"),
  ...emptyLine(1),
  new Paragraph({
    alignment: AlignmentType.CENTER,
    children: [new TextRun({ text: "Matheus Keeven da Silva Ramos", bold: true, size: 26, font: "Arial", color: "222222" })]
  }),
  new Paragraph({
    alignment: AlignmentType.CENTER,
    spacing: { before: 80, after: 80 },
    children: [new TextRun({ text: "Junho de 2026", size: 22, font: "Arial", color: "777777" })]
  }),
  ...emptyLine(2),

  // ── PAGE BREAK ──
  new Paragraph({ children: [new PageBreak()] }),

  // ── 1. VISÃO GERAL ──
  heading1("1. Visão Geral"),
  divider(),
  para("Este documento apresenta a arquitetura de solução em nuvem projetada e implementada como Desafio Final do Bootcamp Arquiteto de Soluções. O cenário proposto simula uma empresa de e-commerce que exige alta disponibilidade, resiliência a falhas e escalabilidade dinâmica para sustentar operação 24/7."),
  ...emptyLine(1),
  para("A solução foi desenvolvida integralmente na AWS, utilizando múltiplas zonas de disponibilidade, serviços gerenciados e infraestrutura como código (IaC) provisionada com Terraform.", { italic: true }),

  ...emptyLine(1),
  heading2("Objetivos Atendidos"),
  bullet("Disponibilidade 24/7 com failover automático entre zonas"),
  bullet("Escalabilidade de 3 a 6 instâncias EC2 Linux conforme a demanda"),
  bullet("Banco de dados gerenciado com replicação Multi-AZ"),
  bullet("Controle de acesso via IAM com permissão mínima"),
  bullet("Monitoramento, logs e recuperação de desastres"),

  // ── PAGE BREAK ──
  new Paragraph({ children: [new PageBreak()] }),

  // ── 2. ARQUITETURA ──
  heading1("2. Arquitetura da Solução"),
  divider(),
  para("A arquitetura é organizada em seis camadas independentes, cada uma com responsabilidade bem definida:"),
  ...emptyLine(1),

  // Tabela de camadas
  new Table({
    width: { size: 9360, type: WidthType.DXA },
    columnWidths: [2400, 2400, 4560],
    rows: [
      new TableRow({
        children: [
          cell("Camada", { width: 2400, bold: true, bg: "1A5276", color: "FFFFFF", center: true }),
          cell("Serviços", { width: 2400, bold: true, bg: "1A5276", color: "FFFFFF", center: true }),
          cell("Responsabilidade", { width: 4560, bold: true, bg: "1A5276", color: "FFFFFF", center: true }),
        ]
      }),
      new TableRow({ children: [
        cell("DNS", { width: 2400, bg: "EBF5FB" }),
        cell("Route 53", { width: 2400 }),
        cell("Resolução de domínio com failover automático regional", { width: 4560 }),
      ]}),
      new TableRow({ children: [
        cell("CDN / Entrega", { width: 2400, bg: "EBF5FB" }),
        cell("CloudFront + S3", { width: 2400 }),
        cell("Cache global de conteúdo estático; S3 como origem dos assets", { width: 4560 }),
      ]}),
      new TableRow({ children: [
        cell("Segurança", { width: 2400, bg: "EBF5FB" }),
        cell("WAF + IAM", { width: 2400 }),
        cell("Filtragem de tráfego malicioso e controle de acesso entre serviços", { width: 4560 }),
      ]}),
      new TableRow({ children: [
        cell("Compute", { width: 2400, bg: "EBF5FB" }),
        cell("ALB + EC2 Auto Scaling", { width: 2400 }),
        cell("Distribuição de carga e escalonamento automático (min 3 / max 6)", { width: 4560 }),
      ]}),
      new TableRow({ children: [
        cell("Dados", { width: 2400, bg: "EBF5FB" }),
        cell("RDS Aurora + Redis", { width: 2400 }),
        cell("Banco MySQL Multi-AZ com failover em menos de 30 segundos e cache", { width: 4560 }),
      ]}),
      new TableRow({ children: [
        cell("Observabilidade", { width: 2400, bg: "EBF5FB" }),
        cell("CloudWatch + AWS Backup", { width: 2400 }),
        cell("Monitoramento de todas as camadas, alertas e snapshots automáticos", { width: 4560 }),
      ]}),
    ]
  }),

  ...emptyLine(2),

  // Diagrama
  heading2("Diagrama da Arquitetura"),
  ...(diagImg ? [
    new Paragraph({
      alignment: AlignmentType.CENTER,
      spacing: { before: 120, after: 120 },
      children: [new ImageRun({
        type: "png",
        data: diagImg,
        transformation: { width: 480, height: 640 },
        altText: { title: "Diagrama AWS", description: "Arquitetura AWS E-commerce", name: "diagrama" }
      })]
    })
  ] : [
    para("[ Inserir diagrama exportado do Miro/Draw.io ]", { italic: true, color: "999999", center: true }),
    para("Arquivo: Trabalho Pos.pdf / diagrama.png", { italic: true, color: "BBBBBB", center: true }),
  ]),

  // ── PAGE BREAK ──
  new Paragraph({ children: [new PageBreak()] }),

  // ── 3. DECISÕES ──
  heading1("3. Decisões de Arquitetura"),
  divider(),
  para("Cada escolha tecnológica foi feita com base em critérios de disponibilidade, custo e capacidade de evolução:"),
  ...emptyLine(1),

  new Table({
    width: { size: 9360, type: WidthType.DXA },
    columnWidths: [3200, 6160],
    rows: [
      new TableRow({ children: [
        cell("Decisão", { width: 3200, bold: true, bg: "1A5276", color: "FFFFFF" }),
        cell("Justificativa", { width: 6160, bold: true, bg: "1A5276", color: "FFFFFF" }),
      ]}),
      new TableRow({ children: [
        cell("Aurora em vez de RDS MySQL padrão", { width: 3200, bg: "EBF5FB" }),
        cell("Failover automático em menos de 30s e throughput 5x maior", { width: 6160 }),
      ]}),
      new TableRow({ children: [
        cell("ALB em vez de NLB", { width: 3200, bg: "EBF5FB" }),
        cell("Roteamento por path — facilita evolução para microsserviços", { width: 6160 }),
      ]}),
      new TableRow({ children: [
        cell("2 AZs em vez de 3", { width: 3200, bg: "EBF5FB" }),
        cell("Atende SLA de 99,99% com custo menor para o cenário proposto", { width: 6160 }),
      ]}),
      new TableRow({ children: [
        cell("Sub-redes privadas para EC2", { width: 3200, bg: "EBF5FB" }),
        cell("Elimina vetor de ataque direto às instâncias — acesso somente pelo ALB", { width: 6160 }),
      ]}),
      new TableRow({ children: [
        cell("Redis para cache", { width: 3200, bg: "EBF5FB" }),
        cell("Reduz chamadas ao banco em consultas repetitivas, melhorando latência", { width: 6160 }),
      ]}),
      new TableRow({ children: [
        cell("Terraform (IaC)", { width: 3200, bg: "EBF5FB" }),
        cell("Infraestrutura reproduzível, versionada e auditável", { width: 6160 }),
      ]}),
    ]
  }),

  // ── PAGE BREAK ──
  new Paragraph({ children: [new PageBreak()] }),

  // ── 4. CENÁRIOS DE FALHA ──
  heading1("4. Cenários de Falha e Recuperação"),
  divider(),

  new Table({
    width: { size: 9360, type: WidthType.DXA },
    columnWidths: [3000, 4000, 2360],
    rows: [
      new TableRow({ children: [
        cell("Falha", { width: 3000, bold: true, bg: "1A5276", color: "FFFFFF" }),
        cell("Recuperação", { width: 4000, bold: true, bg: "1A5276", color: "FFFFFF" }),
        cell("Tempo", { width: 2360, bold: true, bg: "1A5276", color: "FFFFFF", center: true }),
      ]}),
      new TableRow({ children: [
        cell("EC2 para de responder", { width: 3000, bg: "EBF5FB" }),
        cell("Auto Scaling sobe nova instância automaticamente", { width: 4000 }),
        cell("< 3 min", { width: 2360, center: true }),
      ]}),
      new TableRow({ children: [
        cell("AZ inteira cai", { width: 3000, bg: "EBF5FB" }),
        cell("ALB redireciona todo o tráfego para a AZ sobrevivente", { width: 4000 }),
        cell("< 1 min", { width: 2360, center: true }),
      ]}),
      new TableRow({ children: [
        cell("Banco primário falha", { width: 3000, bg: "EBF5FB" }),
        cell("Aurora promove a réplica automaticamente", { width: 4000 }),
        cell("< 30 seg", { width: 2360, center: true }),
      ]}),
      new TableRow({ children: [
        cell("Pico de tráfego (CPU > 70%)", { width: 3000, bg: "EBF5FB" }),
        cell("Auto Scaling adiciona instâncias até o máximo de 6", { width: 4000 }),
        cell("< 3 min", { width: 2360, center: true }),
      ]}),
      new TableRow({ children: [
        cell("Corrupção de dados", { width: 3000, bg: "EBF5FB" }),
        cell("Restauração via AWS Backup point-in-time", { width: 4000 }),
        cell("< 1 hora", { width: 2360, center: true }),
      ]}),
    ]
  }),

  ...emptyLine(2),

  // ── 5. INFRAESTRUTURA COMO CÓDIGO ──
  heading1("5. Infraestrutura como Código (Terraform)"),
  divider(),
  para("Toda a infraestrutura foi provisionada via Terraform, organizada em módulos independentes:"),
  ...emptyLine(1),

  new Table({
    width: { size: 9360, type: WidthType.DXA },
    columnWidths: [2400, 6960],
    rows: [
      new TableRow({ children: [
        cell("Módulo", { width: 2400, bold: true, bg: "1A5276", color: "FFFFFF" }),
        cell("O que provisiona", { width: 6960, bold: true, bg: "1A5276", color: "FFFFFF" }),
      ]}),
      new TableRow({ children: [cell("modules/vpc", { width: 2400, bg: "EBF5FB" }), cell("VPC, subnets públicas/privadas, NAT Gateways, route tables", { width: 6960 })]}),
      new TableRow({ children: [cell("modules/alb", { width: 2400, bg: "EBF5FB" }), cell("Application Load Balancer, Security Group, Target Group", { width: 6960 })]}),
      new TableRow({ children: [cell("modules/ec2", { width: 2400, bg: "EBF5FB" }), cell("Launch Template, Auto Scaling Group, alarmes de CPU no CloudWatch", { width: 6960 })]}),
      new TableRow({ children: [cell("modules/rds", { width: 2400, bg: "EBF5FB" }), cell("Aurora MySQL Multi-AZ — instância primária e réplica", { width: 6960 })]}),
      new TableRow({ children: [cell("modules/iam", { width: 2400, bg: "EBF5FB" }), cell("IAM Role e Instance Profile para as instâncias EC2 acessarem o Aurora", { width: 6960 })]}),
    ]
  }),

  ...emptyLine(2),
  para("Repositório disponível em:", { bold: true }),
  para("github.com/[seu-usuario]/terraform-ecommerce-aws", { italic: true, color: "1A5276" }),
];

const doc = new Document({
  numbering: {
    config: [{
      reference: "bullets",
      levels: [{
        level: 0, format: LevelFormat.BULLET, text: "•", alignment: AlignmentType.LEFT,
        style: { paragraph: { indent: { left: 720, hanging: 360 } } }
      }]
    }]
  },
  styles: {
    default: { document: { run: { font: "Arial", size: 22 } } },
    paragraphStyles: [
      { id: "Heading1", name: "Heading 1", basedOn: "Normal", next: "Normal", quickFormat: true,
        run: { size: 28, bold: true, font: "Arial", color: "1A5276" },
        paragraph: { spacing: { before: 360, after: 160 }, outlineLevel: 0 } },
      { id: "Heading2", name: "Heading 2", basedOn: "Normal", next: "Normal", quickFormat: true,
        run: { size: 24, bold: true, font: "Arial", color: "1F618D" },
        paragraph: { spacing: { before: 240, after: 120 }, outlineLevel: 1 } },
    ]
  },
  sections: [{
    properties: {
      page: {
        size: { width: 11906, height: 16838 },
        margin: { top: 1440, right: 1440, bottom: 1440, left: 1440 }
      }
    },
    headers: {
      default: new Header({ children: [
        new Paragraph({
          alignment: AlignmentType.RIGHT,
          border: { bottom: { style: BorderStyle.SINGLE, size: 4, color: "1A5276", space: 1 } },
          spacing: { before: 0, after: 120 },
          children: [new TextRun({ text: "Bootcamp Arquiteto de Soluções — Desafio Final", size: 18, font: "Arial", color: "777777" })]
        })
      ]})
    },
    footers: {
      default: new Footer({ children: [
        new Paragraph({
          alignment: AlignmentType.CENTER,
          border: { top: { style: BorderStyle.SINGLE, size: 4, color: "CCCCCC", space: 1 } },
          spacing: { before: 120, after: 0 },
          children: [
            new TextRun({ text: "Matheus Keeven da Silva Ramos  |  Junho 2026  |  Página ", size: 18, font: "Arial", color: "999999" }),
            new TextRun({ children: [PageNumber.CURRENT], size: 18, font: "Arial", color: "999999" }),
          ]
        })
      ]})
    },
    children
  }]
});

Packer.toBuffer(doc).then(buf => {
  fs.writeFileSync("C:\\Users\\mathe\\Desktop\\Desafio Final - Matheus Keeven.docx", buf);
  console.log("OK — arquivo salvo em: C:\\Users\\mathe\\Desktop\\Desafio Final - Matheus Keeven.docx");
});
