import json
from reportlab.lib.pagesizes import letter
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.enums import TA_CENTER, TA_JUSTIFY
from reportlab.lib.units import inch
from reportlab.lib.colors import HexColor
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, PageBreak
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont

GOLD = HexColor("#C9A24B")
CREAM = HexColor("#EDE7DA")
DARK = HexColor("#0d0d0d")
GREY = HexColor("#9c9c9c")

with open("chapter1_excerpt.json") as f:
    paras = json.load(f)

doc = SimpleDocTemplate(
    "sample-chapter.pdf",
    pagesize=letter,
    topMargin=1 * inch,
    bottomMargin=1 * inch,
    leftMargin=1.1 * inch,
    rightMargin=1.1 * inch,
    title="The Girl in the Yellow Sweater — Sample Chapter",
    author="Bob Johnson",
)

title_style = ParagraphStyle(
    "TitleStyle", fontName="Times-Bold", fontSize=28, leading=34,
    textColor=DARK, alignment=TA_CENTER, spaceAfter=6,
)
subtitle_style = ParagraphStyle(
    "SubtitleStyle", fontName="Times-Italic", fontSize=14, leading=18,
    textColor=HexColor("#8a6d1f"), alignment=TA_CENTER, spaceAfter=28,
)
eyebrow_style = ParagraphStyle(
    "Eyebrow", fontName="Helvetica", fontSize=9, leading=12,
    textColor=GREY, alignment=TA_CENTER, spaceAfter=4,
)
chapter_style = ParagraphStyle(
    "ChapterStyle", fontName="Times-Bold", fontSize=20, leading=24,
    textColor=DARK, alignment=TA_CENTER, spaceBefore=10, spaceAfter=2,
)
chaptersub_style = ParagraphStyle(
    "ChapterSubStyle", fontName="Times-Italic", fontSize=13, leading=16,
    textColor=HexColor("#8a6d1f"), alignment=TA_CENTER, spaceAfter=26,
)
body_style = ParagraphStyle(
    "BodyStyle", fontName="Times-Roman", fontSize=11, leading=17,
    textColor=HexColor("#1a1a1a"), alignment=TA_JUSTIFY, spaceAfter=10,
    firstLineIndent=18,
)
cta_head = ParagraphStyle(
    "CtaHead", fontName="Times-Bold", fontSize=17, leading=22,
    textColor=DARK, alignment=TA_CENTER, spaceBefore=30, spaceAfter=10,
)
cta_body = ParagraphStyle(
    "CtaBody", fontName="Helvetica", fontSize=11, leading=16,
    textColor=HexColor("#3a3a3a"), alignment=TA_CENTER, spaceAfter=6,
)
cta_link = ParagraphStyle(
    "CtaLink", fontName="Helvetica-Bold", fontSize=12, leading=16,
    textColor=HexColor("#8a6d1f"), alignment=TA_CENTER, spaceAfter=4,
)
footer_style = ParagraphStyle(
    "Footer", fontName="Helvetica", fontSize=8, leading=11,
    textColor=GREY, alignment=TA_CENTER,
)

story = []
story.append(Spacer(1, 0.4 * inch))
story.append(Paragraph("PURPLE SMURPLE MEDIA", eyebrow_style))
story.append(Paragraph("The Girl in the", title_style))
story.append(Paragraph("Yellow Sweater", title_style))
story.append(Paragraph("a novel by Bob Johnson", subtitle_style))
story.append(Spacer(1, 0.3 * inch))
story.append(Paragraph("SAMPLE CHAPTER — CHAPTER ONE", eyebrow_style))
story.append(Paragraph("The Yellow Sweater", chapter_style))
story.append(Paragraph("Act One: The Cold Case", chaptersub_style))

for p in paras:
    # preserve short dialogue-only lines without indent oddities, still fine as paragraphs
    story.append(Paragraph(p.replace("&", "&amp;"), body_style))

story.append(PageBreak())
story.append(Spacer(1, 2.2 * inch))
story.append(Paragraph("Want to know what Angela found in that pocket?", cta_head))
story.append(Paragraph(
    "This has been a sample excerpt of Chapter One. The full story — all 15 chapters, "
    "94,979 words of it — continues where this left off.",
    cta_body,
))
story.append(Spacer(1, 12))
story.append(Paragraph("GET THE FULL BOOK", cta_link))
story.append(Paragraph("Available now on Amazon &amp; wherever books are sold", cta_body))
story.append(Spacer(1, 40))
story.append(Paragraph("© Purple Smurple Media · purplesmurplemedia.com", footer_style))

doc.build(story)
print("done")
