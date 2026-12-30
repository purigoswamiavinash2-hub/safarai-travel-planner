import collections 
import collections.abc
from pptx import Presentation
from pptx.util import Inches, Pt
from pptx.dml.color import RGBColor
from pptx.enum.text import PP_ALIGN

prs = Presentation()
# Set Widescreen 16:9
prs.slide_width = Inches(13.333)
prs.slide_height = Inches(7.5)

# Helper to add standard slide with dark background
def add_slide_with_dark_bg():
    blank_layout = prs.slide_layouts[6]
    slide = prs.slides.add_slide(blank_layout)
    background = slide.background
    fill = background.fill
    fill.solid()
    fill.fore_color.rgb = RGBColor(6, 9, 18) # Matches var(--bg-primary)
    return slide

# Helper to format textbox title
def add_slide_title(slide, text):
    title_box = slide.shapes.add_textbox(Inches(0.5), Inches(0.5), Inches(12.33), Inches(1.0))
    tf = title_box.text_frame
    tf.word_wrap = True
    p = tf.paragraphs[0]
    p.text = text
    p.font.name = 'Plus Jakarta Sans'
    p.font.size = Pt(36)
    p.font.bold = True
    p.font.color.rgb = RGBColor(99, 102, 241) # var(--accent-primary)

# Slide 1: Cover Page (Image fills full screen)
slide1 = prs.slides.add_slide(prs.slide_layouts[6])
slide1.shapes.add_picture('sih_ppt_cover.jpg', 0, 0, width=prs.slide_width, height=prs.slide_height)

# Slide 2: Problem Statement
slide2 = add_slide_with_dark_bg()
slide2.shapes.add_picture('sih_ppt_cover.jpg', 0, 0, width=prs.slide_width, height=prs.slide_height)
# Overlay text box on dark cover style
add_slide_title(slide2, "The Problem in Indian Tourism")
txBox = slide2.shapes.add_textbox(Inches(0.7), Inches(1.8), Inches(11.9), Inches(5.0))
tf = txBox.text_frame
tf.word_wrap = True

bullets2 = [
    ("Route Inefficiencies:", " Tourists waste valuable travel hours due to unoptimized path plotting connecting multi-stops."),
    ("Transit Safety Issues:", " Gaps in tracking & locating certified medical resources or police guidance in tourist nodes."),
    ("Budget Exploitation:", " Extreme variance in local cab/bus charges without dynamic reference routes."),
    ("Information Gaps:", " Inability to resolve weather-aware checklists or monument details in native languages.")
]

for idx, (bold_txt, normal_txt) in enumerate(bullets2):
    p = tf.add_paragraph() if idx > 0 else tf.paragraphs[0]
    p.space_after = Pt(20)
    run1 = p.add_run()
    run1.text = "•  " + bold_txt
    run1.font.bold = True
    run1.font.size = Pt(20)
    run1.font.color.rgb = RGBColor(248, 250, 252) # White
    
    run2 = p.add_run()
    run2.text = normal_txt
    run2.font.size = Pt(18)
    run2.font.color.rgb = RGBColor(148, 163, 184) # Muted text

# Slide 3: Proposed Solution
slide3 = add_slide_with_dark_bg()
add_slide_title(slide3, "Proposed Solution: SafarAI")
txBox = slide3.shapes.add_textbox(Inches(0.7), Inches(1.8), Inches(11.9), Inches(5.0))
tf = txBox.text_frame
tf.word_wrap = True

bullets3 = [
    ("Dynamic Multi-Stop Optimization:", " Connecting attractions with snapped driving geometry using real-road algorithms."),
    ("Integrated Public Transit:", " Providing verified bus line maps, fare details, and prepaid cab systems."),
    ("Advanced Emergency Hub:", " Smart medical routing to map the fastest rescue paths to local Trauma Centers."),
    ("Dynamic Geocoding Search:", " Resolving real attractions for any city in India dynamically on-the-fly.")
]

for idx, (bold_txt, normal_txt) in enumerate(bullets3):
    p = tf.add_paragraph() if idx > 0 else tf.paragraphs[0]
    p.space_after = Pt(20)
    run1 = p.add_run()
    run1.text = "•  " + bold_txt
    run1.font.bold = True
    run1.font.size = Pt(20)
    run1.font.color.rgb = RGBColor(248, 250, 252)
    
    run2 = p.add_run()
    run2.text = normal_txt
    run2.font.size = Pt(18)
    run2.font.color.rgb = RGBColor(148, 163, 184)

# Slide 4: Interactive Dashboard Demo
slide4 = add_slide_with_dark_bg()
add_slide_title(slide4, "Interactive Dashboard Interface")
# Bullet side
txBox = slide4.shapes.add_textbox(Inches(0.5), Inches(1.8), Inches(6.0), Inches(5.0))
tf = txBox.text_frame
tf.word_wrap = True

bullets4 = [
    ("Google Hybrid Satellite Maps:", " Detailed road layers overlaying real-world structures."),
    ("Daily Schedule Timelines:", " Hours planning with multi-lingual audio guide support."),
    ("Green Analytics Metrics:", " Carbon footprint savings visible instantly.")
]

for idx, (bold_txt, normal_txt) in enumerate(bullets4):
    p = tf.add_paragraph() if idx > 0 else tf.paragraphs[0]
    p.space_after = Pt(16)
    run1 = p.add_run()
    run1.text = "•  " + bold_txt
    run1.font.bold = True
    run1.font.size = Pt(18)
    run1.font.color.rgb = RGBColor(248, 250, 252)
    
    run2 = p.add_run()
    run2.text = normal_txt
    run2.font.size = Pt(16)
    run2.font.color.rgb = RGBColor(148, 163, 184)

# Image side
slide4.shapes.add_picture('sih_dashboard_demo.jpg', Inches(6.8), Inches(1.8), width=Inches(6.0))

# Slide 5: AI Innovations
slide5 = add_slide_with_dark_bg()
add_slide_title(slide5, "AI Integrations & Smart Tools")
txBox = slide5.shapes.add_textbox(Inches(0.7), Inches(1.8), Inches(11.9), Inches(5.0))
tf = txBox.text_frame
tf.word_wrap = True

bullets5 = [
    ("SafarAI-GPT Chatbot Agent:", " Generates formatted local rules, cultural tips, and searches Wikipedia summaries keylessly."),
    ("AI Packing Checklist:", " Generates items dynamically based on the destination's real weather description & temperatures."),
    ("Voice Synthesis Narrator:", " Speaks historical monument points with custom rates and pitch sliders in Hindi and English.")
]

for idx, (bold_txt, normal_txt) in enumerate(bullets5):
    p = tf.add_paragraph() if idx > 0 else tf.paragraphs[0]
    p.space_after = Pt(20)
    run1 = p.add_run()
    run1.text = "•  " + bold_txt
    run1.font.bold = True
    run1.font.size = Pt(20)
    run1.font.color.rgb = RGBColor(248, 250, 252)
    
    run2 = p.add_run()
    run2.text = normal_txt
    run2.font.size = Pt(18)
    run2.font.color.rgb = RGBColor(148, 163, 184)

# Slide 6: Technical Stack
slide6 = add_slide_with_dark_bg()
add_slide_title(slide6, "Technical Stack & APIs")
txBox = slide6.shapes.add_textbox(Inches(0.7), Inches(1.8), Inches(11.9), Inches(5.0))
tf = txBox.text_frame
tf.word_wrap = True

bullets6 = [
    ("Frontend Stack:", " HTML5, Custom Glassmorphic CSS3 layouts, Vanilla JavaScript."),
    ("Map Rendering Framework:", " LeafletJS engine loading direct WMS Hybrid satellite layers."),
    ("Geocoding Service:", " Nominatim OSM Engine with strict country-code mapping."),
    ("Road-Snapping Router:", " Open Source Routing Machine (OSRM) geometry translation."),
    ("Data Resolution:", " Overpass OpenStreetMap (POI query) and Wikipedia REST APIs.")
]

for idx, (bold_txt, normal_txt) in enumerate(bullets6):
    p = tf.add_paragraph() if idx > 0 else tf.paragraphs[0]
    p.space_after = Pt(14)
    run1 = p.add_run()
    run1.text = "•  " + bold_txt
    run1.font.bold = True
    run1.font.size = Pt(18)
    run1.font.color.rgb = RGBColor(248, 250, 252)
    
    run2 = p.add_run()
    run2.text = normal_txt
    run2.font.size = Pt(16)
    run2.font.color.rgb = RGBColor(148, 163, 184)

# Slide 7: Safety & SOS
slide7 = add_slide_with_dark_bg()
add_slide_title(slide7, "Safety & Emergency Routing")
txBox = slide7.shapes.add_textbox(Inches(0.7), Inches(1.8), Inches(11.9), Inches(5.0))
tf = txBox.text_frame
tf.word_wrap = True

bullets7 = [
    ("Sidebar Emergency SOS Trigger:", " Immediate window overlay showing local trauma contacts."),
    ("Ambulance Route Assist:", " Real-time mapping script calculates the absolute shortest path to the nearest verified General Hospital."),
    ("Secure Access Lock:", " Session locked password page and OTP verification protects credentials.")
]

for idx, (bold_txt, normal_txt) in enumerate(bullets7):
    p = tf.add_paragraph() if idx > 0 else tf.paragraphs[0]
    p.space_after = Pt(20)
    run1 = p.add_run()
    run1.text = "•  " + bold_txt
    run1.font.bold = True
    run1.font.size = Pt(20)
    run1.font.color.rgb = RGBColor(248, 250, 252)
    
    run2 = p.add_run()
    run2.text = normal_txt
    run2.font.size = Pt(18)
    run2.font.color.rgb = RGBColor(148, 163, 184)

# Slide 8: Future Scaling
slide8 = add_slide_with_dark_bg()
add_slide_title(slide8, "Future Scaling & Roadmap")
txBox = slide8.shapes.add_textbox(Inches(0.7), Inches(1.8), Inches(11.9), Inches(5.0))
tf = txBox.text_frame
tf.word_wrap = True

bullets8 = [
    ("Offline Map Syncing:", " Cache local vector tiles for remote areas with poor internet (e.g. Himalayas, deserts)."),
    ("Direct Booking APIs:", " Integrating state RTC bus portals (RSRTC, UPSRTC) and IRCTC rails."),
    ("AI Group Settlement:", " Advanced ledger splitter saving data to cloud databases for group tour tracking.")
]

for idx, (bold_txt, normal_txt) in enumerate(bullets8):
    p = tf.add_paragraph() if idx > 0 else tf.paragraphs[0]
    p.space_after = Pt(20)
    run1 = p.add_run()
    run1.text = "•  " + bold_txt
    run1.font.bold = True
    run1.font.size = Pt(20)
    run1.font.color.rgb = RGBColor(248, 250, 252)
    
    run2 = p.add_run()
    run2.text = normal_txt
    run2.font.size = Pt(18)
    run2.font.color.rgb = RGBColor(148, 163, 184)

# Slide 9: Why SafarAI Wins
slide9 = add_slide_with_dark_bg()
add_slide_title(slide9, "Key Unique Selling Points (USPs)")
txBox = slide9.shapes.add_textbox(Inches(0.7), Inches(1.8), Inches(11.9), Inches(5.0))
tf = txBox.text_frame
tf.word_wrap = True

bullets9 = [
    ("Zero Latency Performance:", " Completely client-side execution with zero heavy server load."),
    ("Infinite Geocoding:", " Map *any* city in India dynamically rather than relying on static presets."),
    ("Integrated Multimodal System:", " Combining bus networks, cab tracking, hotels, and emergency routing into a single dashboard.")
]

for idx, (bold_txt, normal_txt) in enumerate(bullets9):
    p = tf.add_paragraph() if idx > 0 else tf.paragraphs[0]
    p.space_after = Pt(20)
    run1 = p.add_run()
    run1.text = "•  " + bold_txt
    run1.font.bold = True
    run1.font.size = Pt(20)
    run1.font.color.rgb = RGBColor(248, 250, 252)
    
    run2 = p.add_run()
    run2.text = normal_txt
    run2.font.size = Pt(18)
    run2.font.color.rgb = RGBColor(148, 163, 184)

# Slide 10: Thank You
slide10 = add_slide_with_dark_bg()
txBox = slide10.shapes.add_textbox(Inches(1.0), Inches(2.0), Inches(11.33), Inches(4.0))
tf = txBox.text_frame
tf.word_wrap = True

p1 = tf.paragraphs[0]
p1.alignment = PP_ALIGN.CENTER
run = p1.add_run()
run.text = "Thank You!"
run.font.name = 'Plus Jakarta Sans'
run.font.size = Pt(54)
run.font.bold = True
run.font.color.rgb = RGBColor(99, 102, 241)

p2 = tf.add_paragraph()
p2.alignment = PP_ALIGN.CENTER
p2.space_before = Pt(20)
run_link = p2.add_run()
run_link.text = "Live Demo: https://precious-nougat-87fc82.netlify.app\nDesigned & Developed by Goswami Teams"
run_link.font.name = 'Plus Jakarta Sans'
run_link.font.size = Pt(22)
run_link.font.color.rgb = RGBColor(248, 250, 252)

prs.save('SafarAI_SIH_Presentation.pptx')
print("Successfully generated SafarAI_SIH_Presentation.pptx")
