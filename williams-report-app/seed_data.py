"""Seed report documents for the TinyDB document store.

Each report is one self-contained document: cover metadata plus a list of
systems, each holding severity-graded findings. The shape matches the React
report-viewer kit's expectations field-for-field, so the components need no
changes. The first report is ported verbatim from the kit's original
hardcoded ``REPORT`` object.
"""

REPORTS = [
    {
        "reportNo": "TWS-2261",
        "address": "412 Cedar Hollow Rd",
        "city": "Oakdale",
        "type": "Single-family",
        "sqft": "1,840",
        "year": "1996",
        "date": "03 May 2026",
        "inspector": "M. Alvarez",
        "license": "HI-44912",
        "weather": "61°F, clear",
        "systems": [
            {"id": "roof", "name": "Roof & attic", "code": "ROOF-01", "ic": "home", "findings": [
                {"id": 1, "uid": "r1", "severity": "monitor", "title": "Asphalt shingle wear", "location": "South-facing slope", "photos": [],
                 "narrative": "Granule loss consistent with the age of the roof covering. No active leaks observed at time of inspection.",
                 "recommendation": "Budget for replacement within 3–5 years and monitor for leaks after major storms."},
                {"id": 2, "uid": "r2", "severity": "defect", "title": "Damaged plumbing vent boot", "location": "Rear roof penetration", "photos": [],
                 "narrative": "The rubber boot at the plumbing vent has cracked and is no longer sealing. This is a common entry point for water.",
                 "recommendation": "Have a roofing contractor replace the vent boot to prevent moisture intrusion."},
            ]},
            {"id": "struct", "name": "Structure", "code": "STR-02", "ic": "ruler", "findings": []},
            {"id": "elec", "name": "Electrical", "code": "ELE-03", "ic": "zap", "findings": [
                {"id": 1, "uid": "e1", "severity": "hazard", "title": "Open ground at kitchen outlets", "location": "Kitchen — north wall", "photos": [],
                 "narrative": "Two receptacles near the sink tested with an open ground and are not GFCI-protected. This is a shock hazard in a wet location.",
                 "recommendation": "A licensed electrician should add GFCI protection and correct the grounding before occupancy."},
                {"id": 2, "uid": "e2", "severity": "info", "title": "Panel manufacturer note", "location": "Garage — main panel", "photos": [],
                 "narrative": "The main service panel is a brand with a mixed reliability history. It was operating normally at inspection.",
                 "recommendation": "No action required now; note for future planning."},
            ]},
            {"id": "plumb", "name": "Plumbing", "code": "PLM-04", "ic": "droplet", "findings": [
                {"id": 1, "uid": "p1", "severity": "defect", "title": "Active drip at water heater", "location": "Utility closet", "photos": [],
                 "narrative": "A slow drip is present at the cold-water supply fitting above the water heater. Minor corrosion staining is visible on the tank top.",
                 "recommendation": "Have a licensed plumber evaluate and repair the connection to prevent further corrosion."},
            ]},
            {"id": "hvac", "name": "HVAC", "code": "HVC-05", "ic": "wind", "findings": [
                {"id": 1, "uid": "h1", "severity": "monitor", "title": "HVAC system near end of service life", "location": "Exterior condenser", "photos": [],
                 "narrative": "The condensing unit is approximately 16 years old and cooled adequately during the inspection. Average service life is 15–20 years.",
                 "recommendation": "Continue routine servicing and budget for eventual replacement."},
            ]},
            {"id": "ext", "name": "Exterior", "code": "EXT-06", "ic": "shieldCheck", "findings": [
                {"id": 1, "uid": "x1", "severity": "monitor", "title": "Grading slopes toward foundation", "location": "Northeast corner", "photos": [],
                 "narrative": "Soil grading directs surface water toward the foundation wall, which can contribute to moisture intrusion over time.",
                 "recommendation": "Re-grade to slope away from the home and extend downspouts at least 4 ft from the wall."},
            ]},
            {"id": "int", "name": "Interior", "code": "INT-07", "ic": "home", "findings": []},
            {"id": "grnd", "name": "Grounds", "code": "GRD-08", "ic": "mapPin", "findings": []},
        ],
    },
    {
        "reportNo": "TWS-2278",
        "address": "89 Marigold Ln",
        "city": "Brightwater",
        "type": "Townhouse",
        "sqft": "1,420",
        "year": "2008",
        "date": "19 May 2026",
        "inspector": "D. Okafor",
        "license": "HI-51307",
        "weather": "73°F, partly cloudy",
        "systems": [
            {"id": "roof", "name": "Roof & attic", "code": "ROOF-01", "ic": "home", "findings": [
                {"id": 1, "uid": "r1", "severity": "info", "title": "Roof within expected service life", "location": "Full roof", "photos": [],
                 "narrative": "Architectural shingles are in good condition with no visible damage or granule loss beyond normal wear.",
                 "recommendation": "No action required. Continue routine gutter cleaning."},
            ]},
            {"id": "struct", "name": "Structure", "code": "STR-02", "ic": "ruler", "findings": []},
            {"id": "elec", "name": "Electrical", "code": "ELE-03", "ic": "zap", "findings": [
                {"id": 1, "uid": "e1", "severity": "monitor", "title": "Missing outlet cover plate", "location": "Garage — east wall", "photos": [],
                 "narrative": "One receptacle is missing its cover plate, exposing wiring terminals. No other deficiencies observed on the circuit.",
                 "recommendation": "Install a cover plate; a simple, low-cost correction."},
            ]},
            {"id": "plumb", "name": "Plumbing", "code": "PLM-04", "ic": "droplet", "findings": [
                {"id": 1, "uid": "p1", "severity": "hazard", "title": "No TPR discharge pipe at water heater", "location": "Utility closet", "photos": [],
                 "narrative": "The temperature/pressure relief valve discharges without an extension pipe, creating a scald and pressure hazard.",
                 "recommendation": "A licensed plumber should install a code-compliant discharge pipe terminating near the floor."},
                {"id": 2, "uid": "p2", "severity": "defect", "title": "Slow drain at hall bath", "location": "Hall bathroom sink", "photos": [],
                 "narrative": "The sink drains slowly, consistent with a partial blockage in the trap or branch line.",
                 "recommendation": "Clear the drain line; re-evaluate if the condition recurs."},
            ]},
            {"id": "hvac", "name": "HVAC", "code": "HVC-05", "ic": "wind", "findings": [
                {"id": 1, "uid": "h1", "severity": "info", "title": "Furnace serviced recently", "location": "Mechanical closet", "photos": [],
                 "narrative": "A service tag indicates the furnace was professionally serviced within the last year. Operated normally during inspection.",
                 "recommendation": "Maintain the annual service schedule."},
            ]},
            {"id": "ext", "name": "Exterior", "code": "EXT-06", "ic": "shieldCheck", "findings": [
                {"id": 1, "uid": "x1", "severity": "defect", "title": "Cracked siding panel", "location": "West elevation", "photos": [],
                 "narrative": "A fiber-cement siding panel is cracked near grade, which can admit moisture behind the cladding.",
                 "recommendation": "Replace or seal the damaged panel to prevent water intrusion."},
            ]},
            {"id": "int", "name": "Interior", "code": "INT-07", "ic": "home", "findings": []},
            {"id": "grnd", "name": "Grounds", "code": "GRD-08", "ic": "mapPin", "findings": []},
        ],
    },
]
