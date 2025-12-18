// ===== ACTUAL GCTU PROGRAMMES DATA =====
        const programmesData = [
            // FACULTY OF ENGINEERING
            {
                id: 1,
                name: "BSc. Telecommunications Engineering",
                department: "Faculty of Engineering",
                level: "Bachelor's Degree",
                icon: "📡",
                description: "Comprehensive study of telecommunications systems, wireless networks, fiber optics, and 4G/5G technologies. Prepares students for the rapidly evolving telecom industry.",
                careerPaths: [
                    "Graduate Trainee / Junior Telecom Engineer",
                    "Network Engineer",
                    "Senior Telecom Engineer",
                    "Network Architect / Telecom Solutions Engineer",
                    "Telecom Project Manager / Technical Director"
                ]
            },
            {
                id: 2,
                name: "BSc. Computer Engineering",
                department: "Faculty of Engineering",
                level: "Bachelor's Degree",
                icon: "🔧",
                description: "Integrates electrical engineering with computer science, focusing on hardware-software integration, embedded systems, and computer architecture.",
                careerPaths: [
                    "Junior Computer Engineer",
                    "Embedded Systems Engineer / Hardware Engineer",
                    "Systems Engineer",
                    "Senior Computer Engineer",
                    "Engineering Manager / CTO"
                ]
            },
            {
                id: 3,
                name: "BSc. Mathematics",
                department: "Faculty of Engineering",
                level: "Bachelor's Degree",
                icon: "📐",
                description: "Advanced mathematical theory and applications including analysis, algebra, statistics, and computational mathematics for problem-solving.",
                careerPaths: [
                    "Data Analyst / Research Assistant",
                    "Statistician / Quantitative Analyst",
                    "Operations Research Analyst",
                    "Senior Analyst",
                    "Consultant / Academic / Research Scientist"
                ]
            },
            {
                id: 4,
                name: "BSc. Electrical and Electronic Engineering",
                department: "Faculty of Engineering",
                level: "Bachelor's Degree",
                icon: "⚡",
                description: "Study of electrical systems, electronics, power systems, control systems, and signal processing for industrial and commercial applications.",
                careerPaths: [
                    "Graduate Electrical Engineer",
                    "Electrical / Electronic Engineer",
                    "Control Systems Engineer / Power Engineer",
                    "Senior Engineer",
                    "Engineering Consultant / Project Manager"
                ]
            },
            {
                id: 5,
                name: "BSc. Actuarial Science with Data Analytics",
                department: "Faculty of Engineering",
                level: "Bachelor's Degree",
                icon: "📊",
                description: "Combines actuarial mathematics with data analytics to assess financial risks and opportunities in insurance, finance, and pension sectors.",
                careerPaths: [
                    "Actuarial Analyst",
                    "Junior Actuary",
                    "Senior Actuary",
                    "Chief Risk Officer",
                    "Actuarial Consultant"
                ]
            },
            {
                id: 6,
                name: "BSc. Computational Statistics",
                department: "Faculty of Engineering",
                level: "Bachelor's Degree",
                icon: "📈",
                description: "Focuses on statistical computing, data analysis, machine learning, and big data technologies for modern data-driven decision making.",
                careerPaths: [
                    "Junior Statistician / Data Analyst",
                    "Computational Statistician",
                    "Senior Data Scientist",
                    "Analytics Lead",
                    "Research Director / Consultant"
                ]
            },
            
            // FACULTY OF COMPUTING & INFORMATION SYSTEMS
            {
                id: 7,
                name: "BSc. Information Technology",
                department: "Faculty of Computing & Information Systems",
                level: "Bachelor's Degree",
                icon: "💻",
                description: "Comprehensive IT education covering systems administration, networks, databases, and enterprise IT management.",
                careerPaths: [
                    "IT Support Officer",
                    "Systems Administrator",
                    "IT Analyst",
                    "IT Manager",
                    "IT Director / CIO"
                ]
            },
            {
                id: 8,
                name: "BSc. Mobile Computing",
                department: "Faculty of Computing & Information Systems",
                level: "Bachelor's Degree",
                icon: "📱",
                description: "Specialized training in mobile application development, mobile platforms, UI/UX design, and mobile technology trends.",
                careerPaths: [
                    "Mobile App Developer",
                    "Mobile Software Engineer",
                    "Senior Mobile Developer",
                    "Mobile Solutions Architect",
                    "Product Manager"
                ]
            },
            {
                id: 9,
                name: "BSc. Computer Science",
                department: "Faculty of Computing & Information Systems",
                level: "Bachelor's Degree",
                icon: "🖥️",
                description: "Core computer science programme covering algorithms, software development, databases, AI, and computational theory.",
                careerPaths: [
                    "Junior Software Developer",
                    "Software Engineer",
                    "Senior Software Engineer",
                    "Technical Lead",
                    "Solutions Architect / CTO"
                ]
            },
            {
                id: 10,
                name: "BSc. Software Engineering",
                department: "Faculty of Computing & Information Systems",
                level: "Bachelor's Degree",
                icon: "⚙️",
                description: "Engineering approach to software development with focus on design patterns, testing, DevOps, and large-scale systems.",
                careerPaths: [
                    "Software Developer",
                    "Software Engineer",
                    "Senior Software Engineer",
                    "Software Architect",
                    "Engineering Manager"
                ]
            },
            {
                id: 11,
                name: "BSc. Information Systems",
                department: "Faculty of Computing & Information Systems",
                level: "Bachelor's Degree",
                icon: "🗄️",
                description: "Bridges business and technology, focusing on information systems design, business analysis, and IT strategy.",
                careerPaths: [
                    "Systems Analyst",
                    "Business Analyst",
                    "IT Consultant",
                    "IT Project Manager",
                    "Enterprise Architect"
                ]
            },
            {
                id: 12,
                name: "BSc. Data Science and Analytics",
                department: "Faculty of Computing & Information Systems",
                level: "Bachelor's Degree",
                icon: "📊",
                description: "Advanced programme in data mining, machine learning, statistical analysis, and big data technologies.",
                careerPaths: [
                    "Junior Data Analyst",
                    "Data Scientist",
                    "Machine Learning Engineer",
                    "Senior Data Scientist",
                    "Chief Data Officer"
                ]
            },
            {
                id: 13,
                name: "BSc. Computer Science (Cyber Security)",
                department: "Faculty of Computing & Information Systems",
                level: "Bachelor's Degree",
                icon: "🔒",
                description: "Specialized programme in cybersecurity, ethical hacking, cryptography, security operations, and risk management.",
                careerPaths: [
                    "Cybersecurity Analyst",
                    "Security Engineer",
                    "Penetration Tester",
                    "Security Architect",
                    "Chief Information Security Officer (CISO)"
                ]
            },
            {
                id: 14,
                name: "BSc. Network and System Administration",
                department: "Faculty of Computing & Information Systems",
                level: "Bachelor's Degree",
                icon: "🌐",
                description: "Focuses on network infrastructure, systems administration, cloud computing, and IT operations management.",
                careerPaths: [
                    "Network Support Engineer",
                    "Systems Administrator",
                    "Network Engineer",
                    "Infrastructure Architect",
                    "IT Operations Manager"
                ]
            },
            
            // GCTU BUSINESS SCHOOL
            {
                id: 15,
                name: "BSc. Accounting with Computing",
                department: "GCTU Business School",
                level: "Bachelor's Degree",
                icon: "🧮",
                description: "Combines accounting principles with computing skills for modern financial management and analysis.",
                careerPaths: [
                    "Accounts Clerk / Accounts Assistant",
                    "Junior Accountant",
                    "Accountant / Financial Analyst",
                    "Senior Accountant",
                    "Finance Manager / Chief Financial Officer (CFO)"
                ]
            },
            {
                id: 16,
                name: "BSc. Economics",
                department: "GCTU Business School",
                level: "Bachelor's Degree",
                icon: "💰",
                description: "Study of economic theory, policy analysis, econometrics, and applied economics for public and private sectors.",
                careerPaths: [
                    "Economic Research Assistant",
                    "Policy Analyst",
                    "Economist",
                    "Senior Economist",
                    "Economic Consultant / Government Advisor"
                ]
            },
            {
                id: 17,
                name: "BSc. Procurement and Logistics",
                department: "GCTU Business School",
                level: "Bachelor's Degree",
                icon: "🚚",
                description: "Comprehensive supply chain management covering procurement, logistics, inventory management, and operations.",
                careerPaths: [
                    "Procurement Officer / Logistics Assistant",
                    "Supply Chain Analyst",
                    "Procurement Manager / Logistics Manager",
                    "Supply Chain Manager",
                    "Operations Director"
                ]
            },
            {
                id: 18,
                name: "BSc. Banking and Finance",
                department: "GCTU Business School",
                level: "Bachelor's Degree",
                icon: "🏦",
                description: "Financial services education covering banking operations, investment analysis, risk management, and financial markets.",
                careerPaths: [
                    "Banking Officer / Credit Officer",
                    "Financial Analyst",
                    "Relationship Manager",
                    "Branch Manager",
                    "Finance Director / Investment Manager"
                ]
            },
            {
                id: 19,
                name: "BSc. E-Commerce and Marketing Management",
                department: "GCTU Business School",
                level: "Bachelor's Degree",
                icon: "🛒",
                description: "Digital commerce and marketing strategies including online business models, digital marketing, and e-commerce platforms.",
                careerPaths: [
                    "E-Commerce Officer / Digital Marketing Assistant",
                    "Online Marketing Executive",
                    "E-Commerce Manager",
                    "Digital Marketing Manager",
                    "Head of E-Commerce / Marketing Director"
                ]
            },
            {
                id: 20,
                name: "BSc. Business Administration (Human Resource Management)",
                department: "GCTU Business School",
                level: "Bachelor's Degree",
                icon: "👥",
                description: "HR specialization covering recruitment, training, employee relations, performance management, and organizational development.",
                careerPaths: [
                    "HR Assistant",
                    "HR Officer",
                    "HR Analyst / HR Business Partner",
                    "HR Manager",
                    "Human Resource Director"
                ]
            },
            {
                id: 21,
                name: "BSc. Business Administration (Marketing)",
                department: "GCTU Business School",
                level: "Bachelor's Degree",
                icon: "📢",
                description: "Marketing specialization focusing on brand management, consumer behavior, market research, and marketing strategy.",
                careerPaths: [
                    "Marketing Assistant",
                    "Marketing Executive",
                    "Brand Manager",
                    "Marketing Manager",
                    "Marketing Director"
                ]
            },
            {
                id: 22,
                name: "BSc. Business Administration (Accounting)",
                department: "GCTU Business School",
                level: "Bachelor's Degree",
                icon: "💼",
                description: "Business administration with accounting focus covering financial reporting, auditing, taxation, and management accounting.",
                careerPaths: [
                    "Accounts Assistant",
                    "Accountant",
                    "Auditor / Financial Analyst",
                    "Senior Accountant",
                    "Finance Manager"
                ]
            },
            {
                id: 23,
                name: "BSc. Business Administration (Management)",
                department: "GCTU Business School",
                level: "Bachelor's Degree",
                icon: "📋",
                description: "General management programme covering operations, strategy, leadership, and organizational management.",
                careerPaths: [
                    "Administrative Officer",
                    "Operations Supervisor",
                    "Operations Manager",
                    "Business Manager",
                    "Chief Executive Officer (CEO)"
                ]
            },
            
            // DIPLOMA PROGRAMMES - Computing
            {
                id: 24,
                name: "Diploma in Information Technology",
                department: "Faculty of Computing & Information Systems",
                level: "Diploma",
                icon: "💻",
                description: "Foundational IT skills covering computer systems, networks, and technical support for entry-level IT positions.",
                careerPaths: [
                    "IT Support Technician",
                    "Help Desk Officer",
                    "Systems Support Officer",
                    "IT Supervisor"
                ]
            },
            {
                id: 25,
                name: "Diploma in Data Science and Analytics",
                department: "Faculty of Computing & Information Systems",
                level: "Diploma",
                icon: "📊",
                description: "Introduction to data analysis, visualization, and business intelligence tools for data-driven roles.",
                careerPaths: [
                    "Data Assistant",
                    "Junior Data Analyst",
                    "Business Intelligence Officer"
                ]
            },
            {
                id: 26,
                name: "Diploma in Cyber Security",
                department: "Faculty of Computing & Information Systems",
                level: "Diploma",
                icon: "🔐",
                description: "Basic cybersecurity principles, security operations, and defensive techniques for security support roles.",
                careerPaths: [
                    "Security Support Technician",
                    "SOC Analyst",
                    "Security Administrator"
                ]
            },
            {
                id: 27,
                name: "Diploma in Computer Science",
                department: "Faculty of Computing & Information Systems",
                level: "Diploma",
                icon: "💾",
                description: "Fundamental programming, software development, and computer systems for technical support positions.",
                careerPaths: [
                    "Junior Programmer",
                    "Software Support Officer",
                    "Systems Support Technician"
                ]
            },
            {
                id: 28,
                name: "Diploma in Multimedia Technology",
                department: "Faculty of Computing & Information Systems",
                level: "Diploma",
                icon: "🎨",
                description: "Digital media creation, graphic design, video production, and multimedia content development.",
                careerPaths: [
                    "Multimedia Assistant",
                    "Graphic Designer",
                    "Content Creator"
                ]
            },
            {
                id: 29,
                name: "Diploma in Web Application Development",
                department: "Faculty of Computing & Information Systems",
                level: "Diploma",
                icon: "🌐",
                description: "Web development fundamentals including HTML, CSS, JavaScript, and backend programming for web applications.",
                careerPaths: [
                    "Junior Web Developer",
                    "Front-End / Back-End Developer",
                    "Full-Stack Developer",
                    "Web Solutions Consultant"
                ]
            },
            
            // DIPLOMA PROGRAMMES - Engineering
            {
                id: 30,
                name: "Diploma in Computational Statistics",
                department: "Faculty of Engineering",
                level: "Diploma",
                icon: "📈",
                description: "Statistical methods, data analysis techniques, and computational tools for statistical work.",
                careerPaths: [
                    "Data Assistant",
                    "Junior Data Analyst",
                    "Statistical Officer",
                    "Senior Data Analyst"
                ]
            },
            {
                id: 31,
                name: "Diploma in Telecommunications Engineering",
                department: "Faculty of Engineering",
                level: "Diploma",
                icon: "📡",
                description: "Technical training in telecommunications systems, network installation, and maintenance.",
                careerPaths: [
                    "Telecom Technician",
                    "Network Support Technician",
                    "Field Engineer",
                    "Senior Technician / Supervisor",
                    "Telecom Operations Manager"
                ]
            },
            
            // DIPLOMA PROGRAMMES - Business
            {
                id: 32,
                name: "Diploma in Public Relations",
                department: "GCTU Business School",
                level: "Diploma",
                icon: "📰",
                description: "Communication strategies, media relations, and corporate communications for PR roles.",
                careerPaths: [
                    "PR Assistant",
                    "Communications Officer",
                    "Public Relations Executive",
                    "PR Manager",
                    "Corporate Communications Manager"
                ]
            },
            {
                id: 33,
                name: "Diploma in Management",
                department: "GCTU Business School",
                level: "Diploma",
                icon: "📋",
                description: "Business management fundamentals including operations, administration, and organizational skills.",
                careerPaths: [
                    "Administrative Assistant",
                    "Office Manager",
                    "Operations Supervisor",
                    "Business Administrator"
                ]
            },
            {
                id: 34,
                name: "Diploma in Accounting",
                department: "GCTU Business School",
                level: "Diploma",
                icon: "🧮",
                description: "Basic accounting principles, bookkeeping, financial reporting, and accounting software.",
                careerPaths: [
                    "Accounts Clerk",
                    "Accounts Assistant",
                    "Accounting Officer",
                    "Senior Accounting Officer"
                ]
            },
            {
                id: 35,
                name: "Diploma in Marketing",
                department: "GCTU Business School",
                level: "Diploma",
                icon: "📢",
                description: "Marketing fundamentals, sales techniques, customer relations, and promotional strategies.",
                careerPaths: [
                    "Marketing Assistant",
                    "Sales Representative",
                    "Marketing Officer",
                    "Senior Marketing Officer"
                ]
            }
        ];

        // ===== DOM ELEMENTS =====
        let mobileMenuToggle, navMenu, departmentFilter, searchInput, resetFilters;
        let programmesGrid, careerModal, closeModal, modalBody;
        let modalProgrammeName, modalDepartment;

        // ===== INITIALIZE ON DOM LOAD =====
        document.addEventListener('DOMContentLoaded', function() {
            // Get DOM elements
            mobileMenuToggle = document.getElementById('mobileMenuToggle');
            navMenu = document.getElementById('navMenu');
            departmentFilter = document.getElementById('departmentFilter');
            searchInput = document.getElementById('searchInput');
            resetFilters = document.getElementById('resetFilters');
            programmesGrid = document.getElementById('programmesGrid');
            careerModal = document.getElementById('careerModal');
            closeModal = document.getElementById('closeModal');
            modalBody = document.getElementById('modalBody');
            modalProgrammeName = document.getElementById('modalProgrammeName');
            modalDepartment = document.getElementById('modalDepartment');

            // Verify all elements exist
            if (!mobileMenuToggle || !navMenu || !departmentFilter || !searchInput || 
                !resetFilters || !programmesGrid || !careerModal) {
                console.error('Required DOM elements not found');
                return;
            }

            // Initialize
            populateDepartmentFilter();
            renderProgrammes(programmesData);
            setupEventListeners();
        });

        // ===== POPULATE DEPARTMENT FILTER =====
        function populateDepartmentFilter() {
            const departments = [...new Set(programmesData.map(p => p.department))];
            departments.sort();
            departments.forEach(dept => {
                const option = document.createElement('option');
                option.value = dept;
                option.textContent = dept;
                departmentFilter.appendChild(option);
            });
        }

        // ===== RENDER PROGRAMMES =====
        function renderProgrammes(programmes) {
            if (!programmesGrid) return;

            programmesGrid.innerHTML = '';

            if (programmes.length === 0) {
                programmesGrid.innerHTML = '<div class="no-results">No programmes found matching your criteria. Try adjusting your filters.</div>';
                return;
            }

            programmes.forEach(programme => {
                const card = document.createElement('div');
                card.className = 'programme-card';
                card.innerHTML = `
                    <div class="programme-icon">${programme.icon}</div>
                    <h3>${programme.name}</h3>
                    <div class="programme-department">${programme.department}</div>
                    <p class="programme-description">${programme.description}</p>
                    <button class="view-careers-btn" data-id="${programme.id}">View Career Paths</button>
                `;
                programmesGrid.appendChild(card);
            });
        }

        // ===== FILTER PROGRAMMES =====
        function filterProgrammes() {
            const selectedDept = departmentFilter ? departmentFilter.value : '';
            const searchTerm = searchInput ? searchInput.value.toLowerCase() : '';

            let filtered = programmesData;

            // Filter by department
            if (selectedDept) {
                filtered = filtered.filter(p => p.department === selectedDept);
            }

            // Filter by search term
            if (searchTerm) {
                filtered = filtered.filter(p => 
                    p.name.toLowerCase().includes(searchTerm) ||
                    p.description.toLowerCase().includes(searchTerm)
                );
            }

            renderProgrammes(filtered);
        }

        // ===== OPEN MODAL =====
        function openModal(programmeId) {
            const programme = programmesData.find(p => p.id === parseInt(programmeId));
            if (!programme || !careerModal || !modalBody) return;

            // Set modal header
            if (modalProgrammeName) modalProgrammeName.textContent = programme.name;
            if (modalDepartment) modalDepartment.textContent = `${programme.department} • ${programme.level}`;

            // Build modal body
            let bodyHTML = `
                <div class="modal-section">
                    <h3>Programme Overview</h3>
                    <p>${programme.description}</p>
                    <p style="margin-top: 1rem;"><strong>Level:</strong> ${programme.level}</p>
                </div>

                <div class="modal-section">
                    <h3>Career Progression Path</h3>
                    <p style="color: var(--text-secondary); margin-bottom: 1rem;">
                        This programme prepares you for the following career trajectory:
                    </p>
            `;

            programme.careerPaths.forEach((career, index) => {
                bodyHTML += `
                    <div class="career-path-item">
                        ${index + 1}. ${career}
                    </div>
                `;
            });

            bodyHTML += `</div>`;

            // Additional information section
            bodyHTML += `
                <div class="modal-section">
                    <h3>Why Choose This Programme?</h3>
                    <p style="color: var(--text-secondary);">
                        GCTU's ${programme.name} programme offers industry-relevant training with modern facilities, 
                        experienced faculty, and strong connections to Ghana's ${programme.department === 'Faculty of Computing & Information Systems' ? 'technology' : 
                        programme.department === 'Faculty of Engineering' ? 'engineering' : 'business'} sector. 
                        Graduates are well-prepared for immediate employment or further studies.
                    </p>
                </div>
            `;

            modalBody.innerHTML = bodyHTML;
            careerModal.classList.add('active');
            document.body.style.overflow = 'hidden';
        }

        // ===== CLOSE MODAL =====
        function closeModalFunc() {
            if (careerModal) {
                careerModal.classList.remove('active');
                document.body.style.overflow = 'auto';
            }
        }

        // ===== EVENT LISTENERS =====
        function setupEventListeners() {
            // Mobile menu toggle
            if (mobileMenuToggle && navMenu) {
                mobileMenuToggle.addEventListener('click', function() {
                    navMenu.classList.toggle('active');
                });
            }

            // Navigation links - smooth scroll
            const navLinks = document.querySelectorAll('nav a');
            navLinks.forEach(link => {
                link.addEventListener('click', function(e) {
                    const href = this.getAttribute('href');
                    if (href.startsWith('#')) {
                        e.preventDefault();
                        const target = document.querySelector(href);
                        if (target) {
                            target.scrollIntoView({ behavior: 'smooth' });
                            if (navMenu) navMenu.classList.remove('active');
                        }
                    }
                });
            });

            // CTA button smooth scroll
            const ctaButton = document.querySelector('.cta-button');
            if (ctaButton) {
                ctaButton.addEventListener('click', function(e) {
                    e.preventDefault();
                    const target = document.querySelector('#programmes');
                    if (target) {
                        target.scrollIntoView({ behavior: 'smooth' });
                    }
                });
            }

            // Filter and search
            if (departmentFilter) {
                departmentFilter.addEventListener('change', filterProgrammes);
            }
            if (searchInput) {
                searchInput.addEventListener('input', filterProgrammes);
            }

            // Reset filters
            if (resetFilters) {
                resetFilters.addEventListener('click', function() {
                    if (departmentFilter) departmentFilter.value = '';
                    if (searchInput) searchInput.value = '';
                    renderProgrammes(programmesData);
                });
            }

            // View careers buttons - event delegation
            if (programmesGrid) {
                programmesGrid.addEventListener('click', function(e) {
                    if (e.target.classList.contains('view-careers-btn')) {
                        const programmeId = e.target.getAttribute('data-id');
                        openModal(programmeId);
                    }
                });
            }

            // Close modal
            if (closeModal) {
                closeModal.addEventListener('click', closeModalFunc);
            }

            // Close modal on outside click
            if (careerModal) {
                careerModal.addEventListener('click', function(e) {
                    if (e.target === careerModal) {
                        closeModalFunc();
                    }
                });
            }

            // Close modal on ESC key
            document.addEventListener('keydown', function(e) {
                if (e.key === 'Escape' && careerModal && careerModal.classList.contains('active')) {
                    closeModalFunc();
                }
            });
        }