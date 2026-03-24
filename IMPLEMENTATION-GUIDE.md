# Summit Public Schools - School Health Dashboard
## Implementation Guide & Technical Specification

---

## Overview

This prototype demonstrates a two-dashboard system for Summit Public Schools:

1. **State Report Card Dashboard** - Displays CA Dashboard and WA OSPI metrics
2. **Priorities & Initiatives Dashboard** - Tracks leading indicators for Math Outcomes, Recruitment, and CNS Fundamentals

---

## Schools Covered

| School | State | Dashboard Source |
|--------|-------|------------------|
| Summit Preparatory Charter High School | CA | California School Dashboard |
| Summit Shasta | CA | California School Dashboard |
| Summit Tahoma | CA | California School Dashboard |
| Summit K2 | CA | California School Dashboard |
| Summit Tamalpais | CA | California School Dashboard |
| Summit Atlas | WA | Washington OSPI Report Card |
| Summit Sierra | WA | Washington OSPI Report Card |

---

## Dashboard 1: State Report Card Metrics

### California Schools (CA Dashboard)
| Metric | Description | Data Source |
|--------|-------------|-------------|
| ELA | % Meeting/Exceeding Standard on SBAC | CA Dashboard API or CDE DataQuest |
| Math | % Meeting/Exceeding Standard on SBAC | CA Dashboard API or CDE DataQuest |
| Graduation Rate | 4-Year Adjusted Cohort Rate | CA Dashboard |
| Chronic Absenteeism | % Missing 10%+ of school days | CA Dashboard |
| College/Career | % Meeting College/Career Indicator | CA Dashboard |
| Suspension Rate | % Suspended at least once | CA Dashboard |
| English Learner Progress | ELPI score/status | CA Dashboard |

### Washington Schools (OSPI Report Card)
| Metric | Description | Data Source |
|--------|-------------|-------------|
| ELA | % Meeting Standard on SBA | OSPI Report Card |
| Math | % Meeting Standard on SBA | OSPI Report Card |
| Science | % Meeting Standard on WCAS | OSPI Report Card |
| Graduation Rate | 4-Year Adjusted Cohort Rate | OSPI Report Card |
| Attendance | Regular attendance rate | OSPI Report Card |
| 9th Grade on Track | % of 9th graders on track | OSPI Report Card |

---

## Dashboard 2: Priorities & Initiatives Metrics

### Math Outcomes Initiative

| Metric | Target | Data Source |
|--------|--------|-------------|
| Coaching Meetings per Teacher | 20/year | Internal tracking (Google Sheets/SIS) |
| IM Rubric Observation Scores | Scale 1-5 | Observation data collection |
| Pacing Guide Adherence | On Pace | Curriculum tracking system |
| On-Grade Level % | Improve YoY | Unit assessment data |
| On-Track Level % | Improve YoY | Unit assessment data |

### Recruitment Initiative

| Metric | Target | Data Source |
|--------|--------|-------------|
| Intent to Enroll (ITE) Count | Site-specific | HubSpot CRM |
| ITE Conversion Rate | Improve YoY | HubSpot CRM |
| Lead Sources | Track distribution | HubSpot CRM |
| Source Zip Codes | Geographic analysis | HubSpot CRM |
| Post-Lottery Registration | 100% conversion | Enrollment system |
| Playbook Milestone Completion | 5/5 monthly | Internal tracking |

### CNS Fundamentals Initiative

| Metric | Target | Data Source |
|--------|--------|-------------|
| Oral Defense Completion | 100% seniors | CNS tracking system |
| 4-Year College Acceptance | 100% seniors | Naviance/internal |
| Financial Aid Completion | 100% seniors | FAFSA/CADAA/WASFA tracking |
| Fall PLP Meetings | 100% all students | PLP tracking system |
| Spring PLP/Oral Defense | 100% juniors/seniors | PLP tracking system |
| Webinar Completion | 100% per webinar | Webinar tracking |
| Guaranteed Admission Apps | 100% eligible | Application tracking |

---

## Technical Implementation Options

### Option A: Looker Studio (Recommended)

**Pros:**
- Native to Google Workspace
- Free for your organization
- Easy sharing and embedding
- Good visualization options

**Architecture:**
```
Data Sources → Google Sheets → Looker Studio → Dashboard
```

**Implementation Steps:**

1. **Create Data Layer (Google Sheets)**
   - Sheet 1: State Metrics (updated quarterly after state releases)
   - Sheet 2: Math Initiative Metrics (updated per expedition)
   - Sheet 3: Recruitment Metrics (synced from HubSpot weekly)
   - Sheet 4: CNS Metrics (updated weekly)

2. **Data Refresh Options**
   - **Manual:** Staff updates sheets from state websites/internal systems
   - **Semi-automated:** Apps Script to pull from APIs where available
   - **HubSpot Integration:** Use HubSpot's Google Sheets connector

3. **Looker Studio Setup**
   - Connect all Google Sheets as data sources
   - Create calculated fields for:
     - Year-over-year change
     - % to target
     - Status indicators (On Track/Monitor/At Risk)
   - Build views matching this prototype's layout

### Option B: Custom Web Application

**Pros:**
- Full design control (matches this prototype exactly)
- Can integrate multiple APIs directly
- More interactive capabilities

**Architecture:**
```
APIs/Databases → Backend (Node.js/Python) → Frontend (React/Vue) → Dashboard
```

**Tech Stack Recommendation:**
- Frontend: React + Tailwind CSS
- Backend: Node.js + Express
- Database: PostgreSQL or Google Sheets API
- Hosting: Google Cloud Run or Vercel

---

## Data API Resources

### California Data Sources

**CA Dashboard Additional Assessment Data (CAASPP)**
- API: `https://caaspp-elpac.ets.org/caaspp/`
- Download: DataQuest at `https://dq.cde.ca.gov/dataquest/`
- Requires CDS codes for each school

**Getting CDS Codes:**
- Summit Prep: Search at `https://www.cde.ca.gov/schooldirectory/`

### Washington Data Sources

**OSPI Report Card**
- Data download: `https://washingtonstatereportcard.ospi.k12.wa.us/`
- API documentation: Contact OSPI data services
- Download options: CSV exports by school

### HubSpot Integration

**For Recruitment Data:**
```javascript
// HubSpot API endpoint for contacts/deals
const hubspotApi = 'https://api.hubapi.com/crm/v3/objects/contacts';

// Use HubSpot's native Google Sheets integration
// Or Apps Script to sync data daily
```

---

## Suggested Google Sheets Structure

### Sheet: State_Metrics
| school_id | school_name | state | year | ela_pct | math_pct | grad_rate | chronic_absent | college_career | suspension | el_progress |
|-----------|-------------|-------|------|---------|----------|-----------|----------------|----------------|------------|-------------|

### Sheet: Math_Initiative
| school_id | expedition | coaching_mtgs_avg | im_rubric_avg | pacing_status | on_grade_pct | on_track_pct | updated_date |
|-----------|------------|-------------------|---------------|---------------|--------------|--------------|--------------|

### Sheet: Recruitment
| school_id | month | leads | applications | ites | ite_target | playbook_score | top_source | updated_date |
|-----------|-------|-------|--------------|------|------------|----------------|------------|--------------|

### Sheet: CNS
| school_id | seniors_count | oral_defense_pct | four_year_accept_pct | fin_aid_pct | fall_plp_pct | updated_date |
|-----------|---------------|------------------|----------------------|-------------|--------------|--------------|

---

## Brand Guidelines Applied

### Colors Used
| Purpose | Hex | Usage |
|---------|-----|-------|
| Primary Orange | #f6aa40 | Active states, highlights |
| Primary Coral | #e6553c | Alerts, negative trends |
| Primary Green | #508278 | Success, positive metrics |
| Primary Indigo | #4b4b96 | ELA metrics, secondary actions |
| Primary Teal | #96d2dc | WA schools, recruitment |
| Brown | #503c2d | Primary text |

### Typography
- Font Family: Inter (Google Fonts)
- Headings: 600-700 weight
- Body: 400-500 weight

---

## Next Steps

### Phase 1: Prototype Review (Now)
- [ ] Review this HTML prototype with stakeholders
- [ ] Gather feedback on metrics, layout, and priorities
- [ ] Confirm data sources and refresh frequency needs

### Phase 2: Data Infrastructure (Week 1-2)
- [ ] Set up Google Sheets data layer
- [ ] Establish data collection processes
- [ ] Get CDS codes for all CA schools
- [ ] Set up HubSpot → Google Sheets sync

### Phase 3: Build in Looker Studio (Week 2-3)
- [ ] Create Looker Studio report
- [ ] Connect data sources
- [ ] Build visualizations matching prototype
- [ ] Set up filters (school, time period)

### Phase 4: Testing & Refinement (Week 3-4)
- [ ] Test with real data
- [ ] Gather user feedback
- [ ] Refine visualizations
- [ ] Set up scheduled data refresh

### Phase 5: Launch & Training (Week 4+)
- [ ] Share dashboard links with stakeholders
- [ ] Conduct brief training sessions
- [ ] Document data update procedures
- [ ] Establish dashboard review cadence

---

## Questions for Summit Team

1. **Data Refresh Frequency:** How often should each metric type be updated?
   - State metrics: Annually (when released)?
   - Math initiative: Per expedition?
   - Recruitment: Weekly?
   - CNS: Weekly?

2. **Access Levels:** Who should have view vs. edit access?

3. **Mobile Access:** Is mobile-responsive view important?

4. **Historical Data:** How many years of historical data should be shown?

5. **Drill-Down Needs:** Beyond school-level, do you need teacher-level or student-level views?

---

## Files in This Prototype

- `index.html` - Main dashboard structure
- `styles.css` - Brand-aligned styling
- `script.js` - Interactive functionality
- `IMPLEMENTATION-GUIDE.md` - This document

**To view the prototype:** Open `index.html` in any web browser.
