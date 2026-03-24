// Summit Public Schools Dashboard - Interactive Functionality

document.addEventListener('DOMContentLoaded', function() {
    // Navigation between State and Initiatives dashboards
    const navItems = document.querySelectorAll('.nav-item');
    const dashboardViews = document.querySelectorAll('.dashboard-view');

    navItems.forEach(item => {
        item.addEventListener('click', function() {
            const viewId = this.dataset.view;

            // Update nav active state
            navItems.forEach(nav => nav.classList.remove('active'));
            this.classList.add('active');

            // Show corresponding view
            dashboardViews.forEach(view => view.classList.remove('active'));
            document.getElementById(viewId + 'View').classList.add('active');
        });
    });

    // Initiative tabs (Math, Recruitment, CNS)
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');

    tabButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            const tabId = this.dataset.tab;

            // Update tab active state
            tabButtons.forEach(tab => tab.classList.remove('active'));
            this.classList.add('active');

            // Show corresponding tab content
            tabContents.forEach(content => content.classList.remove('active'));
            document.getElementById(tabId + 'Tab').classList.add('active');
        });
    });

    // School filter functionality
    const schoolFilter = document.getElementById('schoolFilter');

    schoolFilter.addEventListener('change', function() {
        const selectedSchool = this.value;

        // Get all table rows
        const tableRows = document.querySelectorAll('.data-table tbody tr, .comparison-table tbody tr');

        tableRows.forEach(row => {
            if (selectedSchool === 'all') {
                row.style.display = '';
            } else {
                const schoolName = row.querySelector('td')?.textContent.toLowerCase() || '';
                const schoolMap = {
                    'prep': 'prep',
                    'shasta': 'shasta',
                    'tahoma': 'tahoma',
                    'k2': 'k2',
                    'tamalpais': 'tamalpais',
                    'atlas': 'atlas',
                    'sierra': 'sierra'
                };

                if (schoolName.includes(schoolMap[selectedSchool])) {
                    row.style.display = '';
                } else {
                    row.style.display = 'none';
                }
            }
        });

        // Also filter pacing items
        const pacingItems = document.querySelectorAll('.pacing-item');
        pacingItems.forEach(item => {
            if (selectedSchool === 'all') {
                item.style.display = '';
            } else {
                const schoolLabel = item.querySelector('.school-label')?.textContent.toLowerCase() || '';
                const schoolMap = {
                    'prep': 'prep',
                    'shasta': 'shasta',
                    'tahoma': 'tahoma',
                    'k2': 'k2',
                    'tamalpais': 'tamalpais',
                    'atlas': 'atlas',
                    'sierra': 'sierra'
                };

                if (schoolLabel.includes(schoolMap[selectedSchool])) {
                    item.style.display = '';
                } else {
                    item.style.display = 'none';
                }
            }
        });
    });

    // Animate progress rings on page load
    function animateProgressRings() {
        const rings = document.querySelectorAll('.progress-ring-fill');
        rings.forEach(ring => {
            const circumference = 2 * Math.PI * 52; // radius = 52
            const progress = 14 / 20; // 14 out of 20 coaching meetings
            const offset = circumference - (progress * circumference);

            // Start with full offset (no progress)
            ring.style.strokeDasharray = circumference;
            ring.style.strokeDashoffset = circumference;

            // Animate to actual progress
            setTimeout(() => {
                ring.style.transition = 'stroke-dashoffset 1s ease-out';
                ring.style.strokeDashoffset = offset;
            }, 300);
        });
    }

    // Animate bars on scroll into view
    function animateBars() {
        const bars = document.querySelectorAll('.bar, .score-bar, .grade-bar, .source-bar, .chart-bar');

        bars.forEach(bar => {
            const targetWidth = bar.style.width || bar.style.height;
            bar.style.width = '0';
            bar.style.height = bar.style.height ? '0' : undefined;

            setTimeout(() => {
                bar.style.transition = 'all 0.8s ease-out';
                bar.style.width = targetWidth;
                if (bar.classList.contains('chart-bar')) {
                    bar.style.height = targetWidth;
                }
            }, 100);
        });
    }

    // Initialize animations
    animateProgressRings();

    // Re-animate when switching tabs
    tabButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            setTimeout(animateProgressRings, 100);
        });
    });

    // Export button functionality (placeholder)
    const exportButtons = document.querySelectorAll('.btn-export');
    exportButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            alert('Export functionality would generate a PDF or CSV report of the current dashboard view. This is a prototype - full export would be implemented in the production version.');
        });
    });

    // Year/Period selector functionality (placeholder for data refresh)
    const yearSelect = document.getElementById('yearSelect');
    const periodSelect = document.getElementById('periodSelect');

    if (yearSelect) {
        yearSelect.addEventListener('change', function() {
            // In production, this would trigger a data refresh
            console.log('Selected year:', this.value);
            // Show loading state and fetch new data
        });
    }

    if (periodSelect) {
        periodSelect.addEventListener('change', function() {
            // In production, this would trigger a data refresh
            console.log('Selected period:', this.value);
            // Show loading state and fetch new data
        });
    }

    // Hover tooltips for metrics (can be enhanced)
    const metricCards = document.querySelectorAll('.summary-card, .metric-card');
    metricCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-2px)';
            this.style.boxShadow = '0 4px 12px rgba(0,0,0,0.08)';
        });

        card.addEventListener('mouseleave', function() {
            this.style.transform = '';
            this.style.boxShadow = '';
        });
    });

    // Table row click to drill down (placeholder)
    const tableRows = document.querySelectorAll('.data-table tbody tr, .comparison-table tbody tr');
    tableRows.forEach(row => {
        row.style.cursor = 'pointer';
        row.addEventListener('click', function() {
            const schoolName = this.querySelector('td')?.textContent || 'Unknown';
            console.log('Clicked on school:', schoolName);
            // In production, this would open a detailed school view
        });
    });

    // Keyboard navigation
    document.addEventListener('keydown', function(e) {
        // Press 1 for State Dashboard, 2 for Initiatives
        if (e.key === '1') {
            navItems[0].click();
        } else if (e.key === '2') {
            navItems[1].click();
        }

        // When on Initiatives view, press M, R, C to switch tabs
        if (document.getElementById('initiativesView').classList.contains('active')) {
            if (e.key === 'm' || e.key === 'M') {
                tabButtons[0].click();
            } else if (e.key === 'r' || e.key === 'R') {
                tabButtons[1].click();
            } else if (e.key === 'c' || e.key === 'C') {
                tabButtons[2].click();
            }
        }
    });

    // Sample data structure for API integration reference
    const sampleDataStructure = {
        schools: [
            {
                id: 'prep',
                name: 'Summit Preparatory Charter High School',
                shortName: 'Summit Prep',
                state: 'CA',
                stateMetrics: {
                    ela: 58.3,
                    math: 42.1,
                    graduation: 96.2,
                    chronicAbsenteeism: 10.2,
                    collegeCareer: 72.4,
                    suspension: 1.8
                },
                mathInitiative: {
                    coachingMeetingsAvg: 16,
                    imRubricAvg: 3.7,
                    pacingStatus: 'on-pace',
                    onGradePercent: 62
                },
                recruitment: {
                    iteTarget: 280,
                    currentItes: 256,
                    playbookCompliance: 4
                },
                cns: {
                    seniors: 82,
                    oralDefenseComplete: 91,
                    fourYearAcceptance: 96,
                    finAidComplete: 84,
                    fallPlpComplete: 100
                }
            }
            // ... more schools
        ],
        networkTotals: {
            ela: 54.2,
            math: 38.7,
            graduation: 94.1,
            chronicAbsenteeism: 12.4,
            collegeCareer: 67.8,
            suspension: 2.1
        },
        stateAverages: {
            CA: {
                ela: 47.1,
                math: 34.6,
                graduation: 87.3,
                chronicAbsenteeism: 26.2,
                collegeCareer: 46.9,
                suspension: 3.5
            },
            WA: {
                ela: 45.2,
                math: 33.1,
                graduation: 85.8,
                chronicAbsenteeism: 24.8,
                suspension: 3.2
            }
        }
    };

    console.log('Summit Dashboard initialized. Data structure reference:', sampleDataStructure);
});
