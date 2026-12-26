export const options = {
  background: ['Science', 'Commerce', 'Arts', 'Computer Science', 'Engineering', 'Other'],
  interests: ['Technology', 'Programming', 'Artificial Intelligence', 'Mathematics', 'Designing', 'Creativity', 'Business', 'Finance', 'Marketing', 'Research', 'Communication', 'Problem Solving'],
  skills: ['Programming', 'Logical Thinking', 'Communication', 'Creativity', 'Mathematics', 'Analytical Thinking', 'Leadership', 'Problem Solving', 'Designing', 'Data Analysis'],
  environments: ['Working independently', 'Team collaboration', 'Creative work', 'Technical work', 'Research-oriented work', 'Business-oriented work'],
  preference: ['Technology', 'Data Science', 'Artificial Intelligence', 'Design', 'Business', 'Marketing', 'Finance', 'No specific preference']
}

const [SCI, COM, ART, CS, ENG] = options.background
const [SOLO, TEAM, CREATIVE, TECH, RES, BIZ] = options.environments
const list = (s) => s.split(', ')
const career = (title, category, backgrounds, interests, skills, environments, description, duties, education, future) =>
  ({ title, category, backgrounds, interests: list(interests), skills: list(skills), environments, description, duties: list(duties), education, future })

export const careers = [
  career('Software Developer', 'Technology', [CS, ENG, SCI], 'Technology, Programming, Problem Solving, Mathematics', 'Programming, Logical Thinking, Problem Solving, Analytical Thinking', [TECH, TEAM],
    'Designs, builds and maintains applications and software systems.', 'Write and test code, Fix bugs, Review code with teammates', 'BCA, B.Sc. IT or B.E./B.Tech in computing; a strong project portfolio helps.', 'Senior developer, software architect or engineering manager.'),
  career('Data Scientist', 'Data Science', [CS, SCI, ENG], 'Mathematics, Research, Technology, Problem Solving', 'Data Analysis, Mathematics, Analytical Thinking, Programming', [RES, TECH],
    'Turns large datasets into insights and predictive models.', 'Clean and explore data, Build statistical models, Present findings', 'Degree in statistics, mathematics or computer science; a master’s is often valued.', 'Lead data scientist or analytics head across many industries.'),
  career('AI/ML Engineer', 'Artificial Intelligence', [CS, ENG, SCI], 'Artificial Intelligence, Programming, Mathematics, Research', 'Programming, Mathematics, Logical Thinking, Problem Solving', [TECH, RES],
    'Builds and deploys systems that learn from data.', 'Train and evaluate models, Prepare datasets, Deploy models into products', 'B.E./B.Tech or M.Tech in computing or AI, with solid maths.', 'ML architect, research engineer or AI product lead.'),
  career('UI/UX Designer', 'Design', [ART, CS, 'Other'], 'Designing, Creativity, Technology, Communication', 'Designing, Creativity, Communication, Problem Solving', [CREATIVE, TEAM],
    'Creates digital products that are easy and pleasant to use.', 'Research users, Create wireframes and prototypes, Test designs', 'A design degree or certification; the portfolio matters most.', 'Design lead, product designer or UX researcher.'),
  career('Cybersecurity Analyst', 'Technology', [CS, ENG, SCI], 'Technology, Problem Solving, Research, Programming', 'Logical Thinking, Analytical Thinking, Problem Solving, Programming', [TECH, SOLO],
    'Protects networks, systems and data from attacks.', 'Monitor security alerts, Assess vulnerabilities, Respond to incidents', 'Computing degree plus certifications such as CompTIA Security+.', 'Security architect, incident response lead or CISO.'),
  career('Business Analyst', 'Business', [COM, ENG, CS], 'Business, Communication, Problem Solving, Finance', 'Analytical Thinking, Communication, Data Analysis, Leadership', [BIZ, TEAM],
    'Studies business needs and recommends practical improvements.', 'Gather requirements, Analyze processes, Report to stakeholders', 'BBA, B.Com or engineering degree; an MBA is a common next step.', 'Product manager, consultant or strategy lead.'),
  career('Digital Marketer', 'Marketing', [COM, ART, 'Other'], 'Marketing, Creativity, Communication, Business', 'Communication, Creativity, Data Analysis, Leadership', [CREATIVE, BIZ],
    'Promotes brands and grows audiences through online channels.', 'Plan campaigns, Create content, Measure performance', 'Any degree, ideally with marketing or digital certifications.', 'Marketing manager, brand strategist or agency founder.'),
  career('Financial Analyst', 'Finance', [COM, SCI], 'Finance, Business, Mathematics, Research', 'Mathematics, Analytical Thinking, Data Analysis, Logical Thinking', [BIZ, SOLO],
    'Evaluates financial data to guide investment and budget decisions.', 'Build financial models, Forecast performance, Write reports', 'B.Com, BBA or economics; CA or CFA adds weight.', 'Finance manager, portfolio manager or CFO.')
]
