/*
 * The blog's posts: every post of the live site's blog
 * (mywellnessmyfuture.com/blog/, 17 posts over three pages), newest
 * first. Slugs and dates are the live ones; the hero images are copied
 * into /public/blog under their live file names. Audio stays on the live
 * site (absolute URLs, the MP3s are large).
 *
 * Light copy-editing only: typos fixed, cut-off sentences finished,
 * template leftovers dropped, women-only wording made neutral where a
 * post is about all employees. No new facts.
 *
 *   { slug, title, date: 'YYYY-MM-DD', image, excerpt, category?, audio?, body }
 *   body: [{ type: 'h2' | 'h3' | 'p' | 'quote', text }
 *          | { type: 'list', items, ordered? }]
 *
 * The Arabic versions live in posts.ar.js (keyed by slug); posts.js
 * merges them on Arabic pages.
 */

const IMG = '/blog'
const MP3 = 'https://mywellnessmyfuture.com/wp-content/uploads/2025/08'

export const POSTS = [
  {
    slug: 'start-your-journey-to-better-health-in-abu-dhabi-simple-steps-to-a-balanced-life',
    title: 'Start Your Journey to Better Health in Abu Dhabi: Simple Steps to a Balanced Life',
    date: '2025-08-04',
    image: `${IMG}/18001300-3.webp`,
    category: 'physical',
    excerpt:
      'Healthy iftar ideas, skincare for Abu Dhabi’s climate, desk exercises and your annual checkup: small daily steps toward a balanced, healthy life.',
    audio: `${MP3}/Your_Health__The_Ultimate_Investment_for_a_Balanced_Life.mp3`,
    body: [
      {
        type: 'p',
        text: 'In the heart of Abu Dhabi, where modern life intersects with professional ambition, caring for your physical and mental health is one of the most valuable investments you can make. Amid packed schedules and fast-paced days, finding balance between daily activity and self-care is the real secret to a healthy life and a prosperous future.',
      },
      { type: 'h2', text: 'A Healthy Ramadan Iftar for the Modern Family' },
      { type: 'p', text: 'During the month of Ramadan, you can preserve traditions without compromising your health. Choose nutritious recipes such as:' },
      {
        type: 'list',
        items: ['Quinoa-stuffed peppers', 'Lentil and vegetable soup', 'Herb-grilled fish', 'Chopped Arabic salad with lemon', 'Date parfait with yogurt'],
      },
      { type: 'p', text: 'Start your iftar with dates and water to keep your blood sugar balanced, then continue your meal in a moderate, nourishing way.' },
      { type: 'h2', text: 'Protect Your Skin from Abu Dhabi’s Harsh Climate' },
      { type: 'p', text: 'The hot, dry weather directly affects the skin, so keep a daily routine that includes:' },
      {
        type: 'list',
        items: [
          'Daily sunscreen with SPF 30 or higher',
          'Drinking enough water (at least 2.5 liters a day)',
          'A moisturizer suited to your skin type',
          'Antioxidants such as vitamin C, in your diet or in topical products',
          'Early detection through regular dermatology checkups',
          'A hat and sunglasses when you go out during peak hours',
        ],
      },
      { type: 'h2', text: 'Simple Desk Exercises for Abu Dhabi Professionals' },
      {
        type: 'p',
        text: 'Sitting for long hours in front of a computer reduces physical activity and affects your overall health. Fortunately, short exercises can boost your circulation, including:',
      },
      {
        type: 'list',
        items: ['Neck rotations', 'Shoulder rolls and shrugs', 'Seated torso twists', 'Hamstring stretches', 'Leg raises', 'Wrist and finger exercises', 'Deep breathing'],
      },
      { type: 'p', text: 'Make these exercises a daily habit, and refresh your body every hour to hour and a half.' },
      { type: 'h2', text: 'The Annual Health Checkup: A Step You Shouldn’t Delay' },
      { type: 'p', text: 'Don’t wait until you feel sick. The annual checkup is a preventive tool that helps you protect your health. Here’s what to do:' },
      {
        type: 'list',
        ordered: true,
        items: [
          'Book an appointment that fits your schedule',
          'Prepare to fast if necessary',
          'Prepare a list of questions for your doctor',
          'Bring previous test results',
          'Discuss the results clearly and learn about the next steps',
        ],
      },
      { type: 'p', text: 'Early detection can make a big difference in your life.' },
      { type: 'h2', text: 'Prevention Is a Lifestyle, Not a Choice' },
      {
        type: 'p',
        text: 'Small daily decisions make a big impact. Eat balanced meals, stay active even during busy times, and never neglect quality sleep or emotional rest. Your physical health is not just about working out: it’s about everything you do throughout your day.',
      },
      { type: 'h2', text: 'A Final Message to Everyone Living in Abu Dhabi' },
      {
        type: 'p',
        text: 'Health is not a luxury. It’s your true asset in this life. Take care of yourself today to create a future full of energy and radiance. From proper nutrition to skincare, from simple exercises to early prevention, every step you take brings you closer to a healthy, balanced lifestyle.',
      },
    ],
  },

  {
    slug: 'invest-in-your-mental-health-for-a-clearer-and-more-exceptional-future',
    title: 'Invest in Your Mental Health… for a Clearer and More Exceptional Future',
    date: '2025-08-04',
    image: `${IMG}/18001300-2.webp`,
    category: 'mental',
    excerpt:
      'Learning new skills, brain-boosting hobbies and a quick self-check: practical ways to protect your mental health in a city that never stops evolving.',
    audio: `${MP3}/Mental-Wellness_-Your-Brains-Best-Investment.mp3`,
    body: [
      {
        type: 'p',
        text: 'In a city like Abu Dhabi, which never stops evolving, taking care of your mental health is a necessity, not a luxury. Good mental health improves your quality of life, increases your ability to achieve, and enhances your success both professionally and personally.',
      },
      {
        type: 'p',
        text: 'By learning new skills, engaging in mentally stimulating hobbies, and regularly caring for your psychological well-being, you can develop your cognitive abilities and protect your future mental health.',
      },
      { type: 'h2', text: 'Why Is Learning a New Skill Real Nourishment for the Brain?' },
      { type: 'p', text: 'Learning new skills doesn’t just give you a sense of accomplishment; it also contributes, scientifically and practically, to:' },
      {
        type: 'list',
        items: [
          'Improved focus and memory: facing new intellectual challenges strengthens neural connections in the brain.',
          'Delaying age-related cognitive decline: continuous mental activity lowers the risk of conditions like Alzheimer’s.',
          'Boosting self-confidence and competence: mastering something new directly improves your self-esteem.',
          'Stimulating creativity: learning new patterns of thinking helps you solve problems in innovative ways.',
          'Expanding social connections: group activities create positive human bonds that enrich your mental well-being.',
        ],
      },
      { type: 'h2', text: 'Effective Hobbies to Boost Brain Activity and Focus' },
      { type: 'p', text: 'Dedicate regular time to at least one of these hobbies:' },
      {
        type: 'list',
        items: [
          'Playing a musical instrument: combines focus with sensory and visual memory.',
          'Drawing or coloring: relieves stress and activates the brain’s imagination and planning centers.',
          'Solving puzzles: crosswords, logic riddles and similar tasks sharpen analytical thinking.',
          'Trying new recipes: links the senses, memory and creativity.',
          'Daily reading: expands your vocabulary and strengthens focus and deep comprehension.',
        ],
      },
      { type: 'h2', text: 'Quick Survey: Is Your Mental Health Doing Well?' },
      {
        type: 'list',
        items: [
          'Do you feel focused and satisfied during work or study?',
          'How often do you try a new intellectual activity each week?',
          'Do you have clear strategies for managing stress?',
          'Do you sleep regularly and wake up energized?',
          'Do you give yourself time for mental rest every day?',
        ],
      },
      {
        type: 'p',
        text: 'The more “yes” answers you have, the better your mental health. And if not, it may be time to take a positive step toward mental balance.',
      },
      { type: 'h2', text: 'Practical Steps to Boost Your Mental Health' },
      {
        type: 'list',
        items: [
          'Visit libraries and cultural centers around the city.',
          'Enroll in online courses that fit your daily schedule.',
          'Practice meditation and breathing exercises to relieve stress.',
          'Build healthy, supportive social relationships away from digital pressure.',
          'Create a work-life balance by setting aside time for rest and family.',
        ],
      },
      { type: 'h2', text: 'Take the Initiative Today!' },
      {
        type: 'p',
        text: 'Start with a small step: dedicate 30 minutes a day to an activity you love. Learn something new, join a workshop, or simply read an inspiring book. Your mind deserves as much care as your body, if not more.',
      },
    ],
  },

  {
    slug: 'building-healthy-relationships-and-social-wellness-bonds-in-a-strong-communityin-abu-dhabi',
    title: 'Building Healthy Relationships and Social Wellness Bonds in a Strong Community in Abu Dhabi',
    date: '2025-08-04',
    image: `${IMG}/Building-Healthy-Relationships.webp`,
    category: 'social',
    excerpt:
      'Why friendships and a strong support network matter, the communication skills that build trust at work and at home, and simple steps to stronger social wellness.',
    audio: `${MP3}/Social-Wellness_-Building-Connections-and-Communication.mp3`,
    body: [
      { type: 'h2', text: 'Social Wellness: A Foundation for a Balanced and Stable Life' },
      {
        type: 'p',
        text: 'In a rapidly changing world like Abu Dhabi, social wellness is one of the most important pillars of happiness and psychological stability. Strengthening healthy relationships and community bonds builds a strong support network for both the personal and the professional sides of life.',
      },
      { type: 'h2', text: 'The Importance of Friendships and an Effective Social Support Network' },
      { type: 'p', text: 'Friendships and social relationships play a crucial role in supporting mental health. Healthy relationships contribute to:' },
      {
        type: 'list',
        items: [
          'Emotional support: safe spaces to share feelings, relieve stress and exchange advice.',
          'Personal empowerment: more self-confidence, and support for personal and professional growth.',
          'Community impact: community support groups encourage participation in positive community initiatives.',
        ],
      },
      { type: 'h2', text: 'Effective Tips to Strengthen Friendships and Social Relationships' },
      {
        type: 'list',
        items: [
          'Organize regular gatherings, in person or online.',
          'Celebrate achievements and important occasions with colleagues or friends.',
          'Build a culture of active listening and mutual support.',
          'Encourage others to practice self-care and respect their personal needs.',
        ],
      },
      { type: 'h2', text: 'Effective Communication Skills at Work and Home' },
      {
        type: 'p',
        text: 'Good communication is the foundation of successful relationships, in the family and in the workplace. Clear, respectful communication builds trust and reduces conflict. Essential skills include:',
      },
      {
        type: 'list',
        items: [
          'Active listening: showing attention and empathy while giving useful feedback.',
          'Assertive expression: communicating clearly and respectfully, without aggression or hesitation.',
          'Non-verbal language: tone of voice, facial expressions and body language.',
          'Feedback exchange: giving and receiving feedback constructively.',
          'Flexibility: adapting your style to the situation and to different people.',
        ],
      },
      { type: 'p', text: 'Try learning one new communication skill each week, and notice the difference in your relationships!' },
      { type: 'h2', text: 'Steps to Build Strong Social Wellness' },
      {
        type: 'list',
        items: [
          'Take part in community activities and events.',
          'Keep in regular contact with family and friends.',
          'Develop your social skills through workshops or courses.',
          'Build relationships based on trust and mutual respect.',
          'Join support groups or social clubs that match your interests.',
        ],
      },
      { type: 'h2', text: 'Summary' },
      {
        type: 'p',
        text: 'Social wellness is a fundamental pillar of a thriving, balanced life. Investing in your relationships and communication skills improves your quality of life and builds a strong, cohesive community.',
      },
      { type: 'quote', text: 'A strong community starts with strong human connections. Start strengthening your social ties today.' },
      { type: 'h2', text: 'Frequently Asked Questions' },
      { type: 'h3', text: 'What is social wellness, and why is it important in Abu Dhabi?' },
      {
        type: 'p',
        text: 'It is the ability to build healthy, stable relationships. It strengthens psychological and community stability in a dynamic environment like Abu Dhabi.',
      },
      { type: 'h3', text: 'What are the benefits of a strong social support network?' },
      { type: 'list', items: ['Psychological support', 'Personal empowerment', 'A positive impact on the community'] },
      { type: 'h3', text: 'How can social relationships be strengthened?' },
      { type: 'list', items: ['Regular communication', 'Celebrating occasions', 'Supporting self-care', 'Active listening'] },
    ],
  },

  {
    slug: 'frequently-asked-questions-my-emotional-wellness-my-future-program',
    title: 'Frequently Asked Questions: the “My Emotional Wellness, My Future” Program',
    date: '2025-07-28',
    image: `${IMG}/img179.webp`,
    category: 'emotional',
    excerpt:
      'What emotional well-being means, why emotional intelligence matters in the UAE, and how the program helps with stress, confidence and work-life balance.',
    audio: `${MP3}/My_Emotional_Wellness_My_Future__Building_Inner_Strength_and_Transforming_Reality_in_a_Fast-Paced_W.mp3`,
    body: [
      { type: 'h2', text: '1. What is “emotional well-being” according to the program?' },
      {
        type: 'p',
        text: 'Emotional well-being is the ability to manage your emotions consciously and effectively, and to engage with them in a healthy way. It doesn’t mean being happy all the time; it means experiencing emotions deeply, whether positive or negative, and responding in ways that support inner peace.',
      },
      { type: 'h2', text: '2. Why is emotional intelligence especially important in the UAE?' },
      {
        type: 'p',
        text: 'In a diverse environment like the UAE, people face a mix of family traditions, societal expectations and fast-paced, competitive work pressures. Emotional intelligence is essential for employees to keep their balance, handle challenges and sustain strong mental health in this unique context.',
      },
      { type: 'h2', text: '3. What are the main components of the program?' },
      { type: 'p', text: 'The program focuses on six key areas:' },
      {
        type: 'list',
        items: [
          'Emotional self-awareness: understanding emotions and thought patterns',
          'Stress regulation techniques: breathing exercises, emotional rebalancing and mindfulness',
          'Confidence building: fostering self-esteem and assertive expression',
          'Culturally sensitive emotional support: confidential counseling that respects Emirati and Islamic values',
          'Emotional boundary management: balancing personal and professional life',
          'A stronger sense of purpose and belonging: through gratitude, reflection and discovering your personal values',
        ],
      },
      { type: 'h2', text: '4. How does the program address stress and anxiety?' },
      { type: 'p', text: 'The program uses practical techniques such as:' },
      { type: 'list', items: ['Guided breathing exercises', 'Mindfulness workshops', 'Emotional rebalancing practices'] },
      { type: 'p', text: 'These help reduce daily stress, restore mental clarity and lower the risk of emotional burnout.' },
      { type: 'h2', text: '5. What kind of support does the program offer that aligns with Emirati culture?' },
      { type: 'p', text: 'The program provides confidential, emotionally supportive care that honors cultural privacy, including:' },
      {
        type: 'list',
        items: [
          'Counseling sessions that respect Islamic values and family traditions',
          'A safe, judgment-free environment',
          'A deep understanding of the Emirati lifestyle and its daily pressures',
        ],
      },
      { type: 'h2', text: '6. What are the expected benefits of the program?' },
      { type: 'p', text: 'Participants can expect a range of tangible benefits, including:' },
      {
        type: 'list',
        items: [
          'Stronger emotional clarity and better human connection',
          'Greater self-confidence in the workplace',
          'A noticeable reduction in stress and anxiety',
          'A stronger sense of belonging and purpose',
          'More emotional resilience in leadership roles',
          'A healthier balance between personal and professional life',
        ],
      },
      { type: 'h2', text: '7. How does the program support work-life balance?' },
      { type: 'p', text: 'Through practical tools for managing emotional boundaries, the program helps participants:' },
      {
        type: 'list',
        items: ['Set aside time for rest and self-care', 'Avoid burnout at work', 'Create a healthy separation between professional and personal roles'],
      },
      { type: 'p', text: 'The result? A more balanced life, and greater productivity with peace of mind.' },
      { type: 'h2', text: '8. What is the program’s core message?' },
      { type: 'quote', text: 'Emotional intelligence is an inner strength that transforms your reality.' },
      {
        type: 'p',
        text: 'The program believes that taking care of your emotional wellness today is an investment in a brighter, more successful and more balanced future, at work and in life.',
      },
    ],
  },

  {
    slug: 'my-wellness-my-future-through-environmental-health',
    title: 'My Wellness. My Future: Through Environmental Health',
    date: '2025-07-28',
    image: `${IMG}/Through-Environmental-Health.webp`,
    category: 'environmental',
    excerpt:
      'Air, light, noise, clutter and screens shape how you feel every day. The key pillars of environmental health, common challenges and practical fixes for home and work.',
    audio: `${MP3}/Beyond_Green__How_Environmental_Health_Shapes_Your_Mind_Mood_and_Well-being.mp3`,
    body: [
      { type: 'h2', text: 'Introduction' },
      {
        type: 'p',
        text: 'Environmental health is about the physical surroundings that directly affect your physical and emotional well-being: air quality, lighting, noise, how your space is organized, and your living or working environment as a whole. These factors play a big part in how comfortable, focused and mentally well you feel each day.',
      },
      { type: 'h2', text: 'Key Pillars of Environmental Health' },
      { type: 'h3', text: '1. Conscious environmental living' },
      {
        type: 'p',
        text: 'Adopting sustainable habits, such as using less plastic, conserving water and electricity, and consuming mindfully. These habits align with the UAE’s sustainability goals and improve quality of life for individuals and communities.',
      },
      { type: 'h3', text: '2. Removing household toxins' },
      {
        type: 'p',
        text: 'Eliminating harmful chemicals and unnecessary plastics from homes and offices, by choosing safer products and healthy storage methods to protect your family or team.',
      },
      { type: 'h3', text: '3. Better sound, light and air quality' },
      {
        type: 'p',
        text: 'Natural ventilation, proper lighting, noise reduction, and air purifiers or indoor plants to improve the air you breathe.',
      },
      { type: 'h3', text: '4. Managing digital spaces and technology boundaries' },
      { type: 'p', text: 'Digital decluttering and mindful limits on screen time, to improve mental clarity and reduce distractions.' },
      { type: 'h3', text: '5. Designing comfortable, uplifting spaces' },
      {
        type: 'p',
        text: 'Organizing environments to support mental comfort: adding natural elements, using comfortable lighting, and choosing ergonomic furniture for long work hours.',
      },
      { type: 'h2', text: 'Environmental Challenges and Their Effects' },
      {
        type: 'list',
        items: [
          'Poor ventilation and dim lighting lead to physical fatigue, headaches and lower productivity.',
          'Constant noise causes stress and chronic anxiety, and weakens concentration.',
          'Visual clutter increases psychological pressure and discomfort.',
          'Toxic materials can lead to respiratory issues or skin irritation.',
          'A lack of privacy causes emotional fatigue and distraction.',
          'Poorly maintained spaces create a feeling of neglect and discomfort at home or at work.',
        ],
      },
      { type: 'h2', text: 'Practical Solutions for Better Environmental Health' },
      { type: 'h3', text: '1. Transforming your environment for the better' },
      {
        type: 'p',
        text: 'The “My Wellness, My Future” program offers an integrated, practical plan to improve your surroundings and boost your comfort and productivity.',
      },
      { type: 'h3', text: '2. Conscious environmental living' },
      {
        type: 'p',
        text: 'Inspiring, easy-to-apply tips for sustainable living tailored to the Emirati lifestyle, from using less plastic to lowering energy and water use.',
      },
      { type: 'h3', text: '3. Digital space clean-up' },
      {
        type: 'p',
        text: 'Support in organizing your digital files, reducing screen time and breaking phone addiction, to improve focus and mental clarity.',
      },
      { type: 'h3', text: '4. Physical environment harmony' },
      { type: 'p', text: 'Adjusting lighting, air quality, temperature and indoor scents to increase mental comfort and reduce stress.' },
      { type: 'h3', text: '5. Designing healthy homes and workspaces' },
      {
        type: 'p',
        text: 'Smart design principles that make spaces more comfortable, using natural elements like plants, natural light, and ergonomic furniture for long hours and remote work.',
      },
      { type: 'h3', text: '6. Environmental toxin awareness' },
      {
        type: 'p',
        text: 'Identifying household pollutants and offering safer alternatives for everyday products, while improving ventilation and cutting down on synthetic fragrances.',
      },
      { type: 'h3', text: '7. Reconnecting with nature' },
      {
        type: 'p',
        text: 'Outdoor walks, desert meditation or time in parks: activities that calm the nervous system and support mental wellness.',
      },
      { type: 'h2', text: 'Expected Outcomes' },
      {
        type: 'list',
        items: [
          'Comfortable home and work environments that support calm, productivity and well-being.',
          'Greater awareness of sustainable practices and their positive impact on overall health.',
          'Lower stress levels and a noticeable improvement in mood and focus.',
          'More creativity and adaptability, through better organized physical and digital spaces.',
          'A stronger connection to nature and cultural roots, supporting both mental and physical health.',
        ],
      },
      { type: 'h2', text: 'Frequently Asked Questions' },
      { type: 'h3', text: 'What is environmental health, and why does it matter?' },
      {
        type: 'p',
        text: 'It’s everything around you that affects your well-being, from the air you breathe to the chair you sit on. Its impact on mood, focus and mental health is direct and powerful.',
      },
      { type: 'h3', text: 'Can I improve my environment in a small space?' },
      {
        type: 'p',
        text: 'Yes. Even small spaces can become more peaceful and healthy with simple touches, like adding plants, making the most of natural light and placing furniture thoughtfully.',
      },
      { type: 'h3', text: 'How is environmental health linked to sustainability in the UAE?' },
      {
        type: 'p',
        text: 'The UAE promotes a sustainable, healthy lifestyle. Environmental health supports it by reducing waste, conserving resources and encouraging harmony between people and the environment.',
      },
    ],
  },

  {
    slug: 'balancing-body-and-ambition-physical-wellness-struggles-faced-by-emirati-professionals',
    title: 'Balancing Body and Ambition: Physical Wellness Struggles Faced by Emirati Professionals',
    date: '2025-07-22',
    image: `${IMG}/Balancing-Body-and-Ambition.webp`,
    category: 'physical',
    excerpt:
      'Healthy iftar recipes, a dermatologist’s guide to prevention, a 10-minute desk routine and a step-by-step guide to your annual screening, for busy Abu Dhabi professionals.',
    audio: `${MP3}/Everlast-Wellness_-Pathways-to-Peak-Physical-Health-2.mp3`,
    body: [
      {
        type: 'p',
        text: 'Empowering your personal wellbeing journey is the best investment you can make. In the heart of Abu Dhabi, balancing energetic city life with self-care is key. Here are actionable strategies to help you prioritize your physical wellness, nurture your future, and thrive every single day.',
      },
      { type: 'h2', text: 'Take Charge of Your Physical Wellness' },
      {
        type: 'p',
        text: 'Physical wellness is not just about exercise: it’s about daily choices in nutrition, movement and preventive health. These practical tips are tailored for the Abu Dhabi professional and the modern family.',
      },
      { type: 'h3', text: '1. Five healthy iftar recipes for the modern family' },
      { type: 'p', text: 'Balancing tradition and health during Ramadan can be simple:' },
      {
        type: 'list',
        items: ['Stuffed bell peppers with quinoa', 'Lentil and vegetable soup', 'Grilled fish with fresh herbs', 'Arabic chopped salad with lemon', 'Date and yoghurt parfait'],
      },
      { type: 'p', text: 'Break your fast with dates and water to stabilize your blood sugar before the main meal.' },
      { type: 'h3', text: '2. The truth about anti-aging: a dermatologist’s guide to prevention' },
      { type: 'p', text: 'Abu Dhabi’s climate poses special challenges for skin health:' },
      {
        type: 'list',
        items: [
          'Sunscreen: apply a broad-spectrum SPF 30+ daily, even indoors.',
          'Hydration: drink at least 2.5 L of water a day, and use a moisturizer suited to your skin.',
          'Antioxidants: include vitamin C-rich foods and topical products.',
          'Annual skin checkups: early detection is vital.',
        ],
      },
      { type: 'p', text: 'Wear a hat and sunglasses when you’re outside during peak sun hours.' },
      { type: 'h3', text: '3. Desk stretches: a 10-minute routine for the busy professional' },
      { type: 'p', text: 'Break up long hours of sitting with this quick desk routine:' },
      {
        type: 'list',
        items: [
          'Neck rolls',
          'Shoulder shrugs and rolls',
          'Seated torso twists',
          'Desk push-ups',
          'Hamstring stretch',
          'Wrist circles and finger stretches',
          'Seated figure-four stretch',
          'Standing calf raises',
          'Ankle rolls',
          'Deep breathing',
        ],
      },
      { type: 'p', text: 'Set a reminder to stretch every 60 to 90 minutes, to stay energized and prevent stiffness.' },
      { type: 'h3', text: '4. Understanding your annual health screening: a step-by-step guide' },
      { type: 'p', text: 'Prevention secures your future health. Use this step-by-step approach:' },
      {
        type: 'list',
        ordered: true,
        items: [
          'Schedule in advance: secure a convenient time that fits your routine.',
          'Fasting prep: fasting leads to accurate blood test results.',
          'List your concerns: prepare questions about your lifestyle or symptoms.',
          'Bring records: bring your medications and previous results for the best medical advice.',
          'Review results: ask for a clear explanation of your screening and the next steps.',
        ],
      },
      { type: 'p', text: 'Annual screenings help you detect issues early and protect your privacy and wellbeing.' },
      { type: 'h2', text: 'Your Wellness, Your Future' },
      {
        type: 'p',
        text: 'Building lifelong wellness is your greatest asset. When you invest in nutrition, movement and preventive self-care, you lay the foundation for a brighter, healthier future, right here in Abu Dhabi. Start today, for your wellness and your future.',
      },
    ],
  },

  {
    slug: 'programs-services-1',
    title: 'Programs & Services',
    date: '2025-07-21',
    image: `${IMG}/18001300-4.webp`,
    excerpt:
      'Individual and online consultations, preventive health services, mental health support and the My BioFit programs, from a 3-month reset to a 1-year experience.',
    body: [
      {
        type: 'p',
        text: 'At My Wellness – My Future, we believe in a future where wellness is proactive, personalized and deeply empowering. Our programs and services are thoughtfully curated to serve everyone, whether you seek renewal, support, prevention or deep transformation. Each offering is rooted in science, delivered with compassion, and designed to elevate your life from the inside out.',
      },
      { type: 'h3', text: 'Individual Consultation' },
      { type: 'p', text: 'Personalized, one-on-one sessions focused on healing, growth and emotional well-being.' },
      { type: 'h3', text: 'Online Sessions' },
      {
        type: 'p',
        text: 'A safe space to improve communication, rebuild trust and strengthen emotional connection, grounded in scientific evidence.',
      },
      { type: 'h2', text: 'Services Designed for Emirati Employees' },
      { type: 'h3', text: 'Preventive Health Services' },
      {
        type: 'p',
        text: 'Prevention is the foundation of lifelong wellness. We offer early screening and personalized risk assessments that help you stay ahead of potential health issues. Services include:',
      },
      {
        type: 'list',
        items: [
          'Annual full-body checkups',
          'Women’s hormonal panels',
          'Nutrient and mineral profiling',
          'Cancer screening (breast, cervical, skin)',
          'Immune function testing',
          'Lifestyle-related risk assessments (diabetes, PCOS, cardiovascular health)',
        ],
      },
      {
        type: 'p',
        text: 'Clients also receive tailored prevention plans, covering sleep, stress, nutrition, physical activity and detox routines, to reduce risk and optimize wellness naturally.',
      },
      { type: 'h3', text: 'Mental Health Support' },
      {
        type: 'p',
        text: 'Emotional well-being is the core of a radiant life. We offer compassionate mental health care to help you restore emotional balance, overcome burnout and rediscover inner calm. Support options include:',
      },
      {
        type: 'list',
        items: [
          'One-on-one therapy and coaching',
          'Group support circles (grief, anxiety, body image)',
          'Stress resilience workshops',
          'Mindfulness and cognitive behavioral therapy (CBT)',
          'Guided meditation and breathing sessions',
          'Trauma-informed care for anyone facing life transitions or emotional fatigue',
        ],
      },
      {
        type: 'p',
        text: 'Our team includes licensed psychologists, counselors and certified wellness coaches, all committed to safe, nonjudgmental and culturally sensitive care.',
      },
      { type: 'h2', text: 'My BioFit Wellness Programs' },
      {
        type: 'p',
        text: 'Our flagship program, My BioFit, is a structured journey through different stages of wellness. Each stage is designed around unique needs, schedules and wellness goals. The programs combine nutrition, regenerative treatments, stress management and physical optimization, through advanced diagnostics and therapeutic care.',
      },
      { type: 'h3', text: '3-Month Reset' },
      { type: 'p', text: 'A short-term revitalization program designed to boost energy, reboot metabolism and clear mental fog.' },
      { type: 'h3', text: '6-Month Transformation' },
      { type: 'p', text: 'A deeper commitment to physical and mental renewal. This program includes intensive wellness coaching.' },
      { type: 'h3', text: '9-Month Wellness Plan' },
      { type: 'p', text: 'Designed for long-term lifestyle change and full-body healing. Includes cellular nutrition.' },
      { type: 'h3', text: '1-Year Experience' },
      { type: 'p', text: 'Our most luxurious and in-depth wellness journey. This experience offers private consultations.' },
    ],
  },

  {
    slug: 'events-campaigns-1',
    title: 'Events & Campaigns',
    date: '2025-07-21',
    image: `${IMG}/18001300-5.webp`,
    excerpt:
      'Awareness events on hormone wellness and mental health, and free check-up campaigns: Ramadan screening, back-to-work health checks and preventive health days.',
    body: [
      { type: 'h2', text: 'Awareness Events' },
      { type: 'h3', text: 'Hormone Wellness' },
      {
        type: 'p',
        text: 'A focused awareness event that educates employees about hormonal health and its impact on daily energy, mood and productivity. It includes expert talks, self-assessment tools and practical tips to support hormonal balance through lifestyle, nutrition and stress management.',
      },
      { type: 'h3', text: 'Mental Health' },
      {
        type: 'p',
        text: 'An initiative dedicated to mental clarity, emotional balance and psychological resilience in the workplace. It offers guided discussions, expert-led workshops and mindfulness practices that help participants manage stress, avoid burnout and build healthier mindsets.',
      },
      { type: 'h3', text: 'Back to Practice' },
      {
        type: 'p',
        text: 'A campaign that helps employees ease back into work routines after holidays, leave or extended breaks. It offers screenings for stress, sleep quality, vitamin levels and overall vitality, and participants receive personalized strategies to boost focus, immunity and energy at work.',
      },
      { type: 'h2', text: 'Free Check-Up Campaigns' },
      { type: 'h3', text: 'Ramadan Wellness Screening' },
      {
        type: 'p',
        text: 'Held during the holy month, this campaign helps employees maintain physical vitality, metabolic balance and immune strength while fasting.',
      },
      {
        type: 'list',
        items: ['Checks for blood sugar levels', 'Practical guidance on how to sustain your energy', 'Accessible, impactful care'],
      },
      { type: 'h3', text: 'Back-to-Work Health Check' },
      {
        type: 'p',
        text: 'A structured wellness initiative for professionals returning to their routine after time away. Participants receive comprehensive screenings and recovery guidance designed to restore energy, support immune function and sharpen focus in high-performance settings.',
      },
      { type: 'h3', text: 'Preventive Health Days' },
      { type: 'p', text: 'Dedicated days of proactive wellness screenings and early detection, in a supportive, accessible format.' },
      {
        type: 'list',
        items: ['Identifies potential health risks early', 'Encourages a culture of prevention', 'Encourages regular check-ups in the workplace'],
      },
    ],
  },

  {
    slug: 'introduction-to-emotional-wellness',
    title: 'Introduction to Emotional Wellness',
    date: '2025-07-20',
    image: `${IMG}/img95.webp`,
    category: 'emotional',
    excerpt:
      'Emotional wellness is navigating life with resilience, self-compassion and awareness. What it covers, what our support includes, and the outcomes we aim for.',
    audio: `${MP3}/Beyond_Happiness__Unpacking_Emotional_Wellness_for_the_Emirati_Professional.mp3`,
    body: [
      { type: 'h2', text: 'Definition & Expanded Focus' },
      { type: 'h3', text: 'Definition' },
      {
        type: 'p',
        text: 'Emotional wellness is the ability to navigate life with resilience, self-compassion and emotional awareness. It’s not about being “happy all the time”: it’s about feeling your emotions fully and knowing how to process them in healthy, empowering ways. For many Emirati employees, this includes balancing cultural expectations, family roles, personal goals, and the quiet inner voice that deserves to be heard.',
      },
      { type: 'h3', text: 'Expanded focus' },
      {
        type: 'list',
        items: [
          'Emotional literacy and expression',
          'Self-esteem, body image and inner dialogue coaching',
          'Guided journaling, mirror work and emotional detox',
          'Support circles for grief, heartbreak and trauma recovery',
          'Stress management and emotional resilience techniques',
        ],
      },
      { type: 'h2', text: 'What It Includes' },
      { type: 'h3', text: 'Emotional & self-awareness' },
      {
        type: 'p',
        text: 'Guided sessions that help you recognize and understand your emotions, thoughts and behavioral patterns, building the self-awareness that leads to better decisions and stronger performance at work.',
      },
      { type: 'h3', text: 'Stress regulation tools' },
      {
        type: 'p',
        text: 'Breathwork, emotional reset techniques and workplace mindfulness sessions help professionals reduce anxiety, restore focus and build resilience during demanding tasks or high-pressure situations.',
      },
      { type: 'h3', text: 'Confidence coaching' },
      {
        type: 'p',
        text: 'Programs designed to nurture self-worth, especially for Emirati employees and emerging leaders, including voice empowerment techniques and assertive communication.',
      },
      { type: 'h3', text: 'Culturally sensitive coaching' },
      {
        type: 'p',
        text: 'Confidential emotional support rooted in Islamic values and Emirati cultural understanding: a safe space for employees to express and reframe their challenges without judgment.',
      },
      { type: 'h3', text: 'Emotional boundaries' },
      {
        type: 'p',
        text: 'Coaching on time and energy management, emotional detachment from work stress, and balancing ambition, family roles and personal needs without emotional burnout.',
      },
      { type: 'h3', text: 'Connection, purpose & belonging' },
      {
        type: 'p',
        text: 'Support in reconnecting with purpose and meaning in your work, through values-based coaching, gratitude practices and emotional alignment strategies that lift your daily motivation.',
      },
      { type: 'h2', text: 'Targeted Outcomes' },
      {
        type: 'list',
        ordered: true,
        items: [
          'Improved emotional clarity, communication and workplace relationships',
          'Greater self-confidence in meetings, public speaking and decision-making',
          'Lower stress, anxiety and risk of emotional exhaustion',
          'A stronger sense of purpose, lasting fulfillment and an empowered identity at work',
          'Better emotional boundaries with colleagues and leadership',
          'Long-term emotional resilience for high-pressure roles and leadership growth',
        ],
      },
    ],
  },

  {
    slug: 'introduction-to-social-wellness',
    title: 'Introduction to Social Wellness',
    date: '2025-07-20',
    image: `${IMG}/18001300-6.webp`,
    category: 'social',
    excerpt:
      'Social wellness is the ability to form meaningful relationships, keep a support system and feel you belong. Communication, boundaries, confidence and community.',
    audio: `${MP3}/Beyond_Connections__Building_Social_Wellness_for_a_Thriving_Life_and_Career.mp3`,
    body: [
      { type: 'h2', text: 'Definition & Expanded Focus' },
      { type: 'h3', text: 'Definition' },
      { type: 'p', text: 'Social wellness is the ability to form meaningful relationships, maintain a support system and create a sense of belonging.' },
      { type: 'h3', text: 'Expanded focus' },
      {
        type: 'list',
        items: [
          'Wellness support groups and circles for Emirati employees',
          'Communication and boundary-setting skills',
          'Deep listening, empathy and conflict resolution',
          'Safe spaces for connection, sharing and fellowship',
          'Building community through volunteering and shared values',
        ],
      },
      { type: 'h2', text: 'What It Includes' },
      { type: 'h3', text: 'Communication coaching' },
      {
        type: 'p',
        text: 'Workshops and coaching that strengthen public speaking, active listening and assertive yet respectful expression: essential for meetings, teamwork and leadership.',
      },
      { type: 'h3', text: 'Building healthy boundaries' },
      {
        type: 'p',
        text: 'Learn how to keep respectful limits in professional and personal relationships, avoid emotional drain and prioritize your values, without guilt or fear.',
      },
      { type: 'h3', text: 'Confidence in social settings' },
      {
        type: 'p',
        text: 'Support for introverts, new professionals and anyone in male-dominated spaces to speak up, advocate for themselves and engage confidently in public or group settings.',
      },
      { type: 'h3', text: 'Relationship health' },
      {
        type: 'p',
        text: 'Guided sessions and group discussions on strengthening relationships with family, colleagues and friends, with tools to handle misunderstandings and cultural dynamics gracefully.',
      },
      { type: 'h3', text: 'Community engagement' },
      {
        type: 'p',
        text: 'Safe circles and community initiatives for Emirati employees to connect, support each other and celebrate shared experiences, through volunteering, group wellness activities and mentorship.',
      },
      { type: 'h3', text: 'Social resilience in the workplace' },
      {
        type: 'p',
        text: 'Practical strategies for navigating team stress, gossip culture, criticism or isolation. Learn how to stay grounded, supportive and professional without emotional overload.',
      },
      { type: 'h2', text: 'Targeted Outcomes' },
      {
        type: 'list',
        ordered: true,
        items: [
          'Better communication skills and stronger interpersonal relationships',
          'More self-confidence in group settings, panels and team discussions',
          'Healthy emotional boundaries, and less social anxiety or people-pleasing',
          'A stronger sense of connection, belonging and mutual respect at work',
          'Greater ease with social roles, cultural expectations and etiquette',
          'Long-term social resilience, collaboration and trust-building skills',
        ],
      },
    ],
  },

  {
    slug: 'introduction-to-intellectual-wellness',
    title: 'Introduction to Intellectual Wellness',
    date: '2025-07-20',
    image: `${IMG}/18001300-7.webp`,
    category: 'intellectual',
    excerpt:
      'Intellectual wellness means stimulating your mind through learning, creativity and critical thinking. Lifelong learning, book circles, skill-building and curiosity.',
    audio: `${MP3}/Beyond_Books__How_Intellectual_Wellness_Transforms_Your_Life.mp3`,
    body: [
      { type: 'h2', text: 'Definition & Expanded Focus' },
      { type: 'h3', text: 'Definition' },
      { type: 'p', text: 'Intellectual wellness involves stimulating your mind through learning, creativity and critical thinking.' },
      { type: 'h3', text: 'Expanded focus' },
      {
        type: 'list',
        items: [
          'Book clubs, lectures and educational workshops',
          'Creative expression through art, writing and innovation',
          'Mental challenges that foster growth and curiosity',
          'Developing new skills, hobbies and areas of expertise',
          'Lifelong learning, in structured and informal formats',
        ],
      },
      { type: 'h2', text: 'What It Includes' },
      { type: 'h3', text: 'Lifelong learning opportunities' },
      {
        type: 'p',
        text: 'Engaging lectures, self-paced courses and curated learning resources tailored to busy professionals, on topics like emotional intelligence, Islamic psychology and innovation.',
      },
      { type: 'h3', text: 'Creative exploration' },
      {
        type: 'p',
        text: 'Artistic and intellectual expression through writing, journaling, calligraphy, painting or storytelling. These practices reduce stress while building self-awareness and cognitive flexibility.',
      },
      { type: 'h3', text: 'Book circles & discussion groups' },
      {
        type: 'p',
        text: 'Small, supportive communities that explore literature, culture, self-development and professional topics, building confidence in speaking, critical thinking and the exchange of ideas.',
      },
      { type: 'h3', text: 'Skill-building' },
      {
        type: 'p',
        text: 'Workshops on time management, public speaking, conflict resolution, digital literacy or starting a business, empowering you to lead, contribute and adapt with ease.',
      },
      { type: 'h3', text: 'Critical thinking & reflection' },
      {
        type: 'p',
        text: 'Tools that promote deeper analysis, clearer decisions and better problem-solving, including value-aligned reflection questions and structured thought practices rooted in Islamic ethics.',
      },
      { type: 'h3', text: 'Innovation & curiosity' },
      {
        type: 'p',
        text: 'Support for developing curiosity as a life skill: exploring new hobbies, technologies, research fields or creative disciplines that nourish both intellect and soul.',
      },
      { type: 'h2', text: 'Targeted Outcomes' },
      {
        type: 'list',
        ordered: true,
        items: [
          'A stronger ability to think critically, analyze clearly and communicate confidently',
          'An empowered voice in professional, cultural or educational conversations',
          'More motivation for learning, self-refinement and academic exploration',
          'Greater joy and satisfaction through mental challenge and creativity',
          'Ongoing brain stimulation that supports focus, memory and clarity',
          'A deeper sense of contribution, legacy and lifelong personal growth',
        ],
      },
    ],
  },

  {
    // The live post's body is a copy of "Introduction to Occupational
    // Wellness" (a publishing slip), and its photo a career meeting. The
    // text below is the live site's own Cultural Wellness page instead
    // (the same copy as dimension/content/cultural.js), with its photo.
    slug: 'introduction-to-cultural-wellness',
    title: 'Introduction to Cultural Wellness',
    date: '2025-07-20',
    image: '/cultural/img48.webp',
    category: 'cultural',
    excerpt:
      'Cultural wellness means honoring your identity, traditions and values while respecting diversity. Heritage, storytelling, traditional practices and intercultural dialogue.',
    audio: `${MP3}/Cultural_Wellness__Reshaping_Career_Balance_and_Empowerment_for_a_Holistic_Life.mp3`,
    body: [
      { type: 'h2', text: 'Definition & Expanded Focus' },
      { type: 'h3', text: 'Definition' },
      {
        type: 'p',
        text: 'Cultural wellness means honoring your identity, traditions and values, while celebrating and respecting diversity. When Emirati professionals celebrate their heritage and the diversity around them, they grow in pride, belonging and purpose.',
      },
      { type: 'h3', text: 'Expanded focus' },
      {
        type: 'list',
        items: [
          'Cultural storytelling and heritage exploration',
          'Respect for diversity and inclusive spaces',
          'Traditional wellness practices from many cultures',
          'Self-expression through fashion, food and rituals',
          'A strong cultural identity that supports pride and belonging',
        ],
      },
      { type: 'h2', text: 'What It Includes' },
      { type: 'h3', text: 'Heritage & identity exploration' },
      {
        type: 'p',
        text: 'Workshops and journaling prompts to reconnect with your cultural roots, understand your own story, and take pride in your family, tribal and national history.',
      },
      { type: 'h3', text: 'Cultural storytelling & expression' },
      {
        type: 'p',
        text: 'Space to express who you are through poetry, language, attire, food and family rituals, sharing and preserving traditions while inspiring others.',
      },
      { type: 'h3', text: 'Traditional wellness practices' },
      {
        type: 'p',
        text: 'Reviving Emirati and Arab wellness traditions, such as henna, hijama, herbal remedies, incense therapy, hammam rituals and ancestral healing foods, to honor both body and lineage.',
      },
      { type: 'h3', text: 'Creative & cultural engagement' },
      {
        type: 'p',
        text: 'Cultural arts, from calligraphy and embroidery to music, literature and crafts, as tools for self-expression, stress relief and cultural preservation.',
      },
      { type: 'h3', text: 'Respect for diversity' },
      {
        type: 'p',
        text: 'Programs that grow empathy, curiosity and respect for other cultures, religions and lifestyles, while strengthening confidence and pride in your own values and beliefs.',
      },
      { type: 'h3', text: 'Intercultural dialogue' },
      {
        type: 'p',
        text: 'Community exchange, intergenerational mentorship and cross-cultural understanding, building bridges between modern Emirati identity and global citizenship.',
      },
      { type: 'h2', text: 'Targeted Outcomes' },
      {
        type: 'list',
        ordered: true,
        items: [
          'Stronger pride in national identity, heritage and family history',
          'Greater emotional resilience, through cultural grounding and storytelling',
          'Closer connection to ancestral wellness practices and personal traditions',
          'A confident voice, expressed through clothing, rituals and language',
          'Stronger bonds across generations and community networks',
          'A deeper sense of belonging, purpose and contribution in a diverse world',
        ],
      },
    ],
  },

  {
    // the live post's audio player is the Cultural Wellness episode
    // (a publishing slip), so no audio here
    slug: 'introduction-to-financial-wellness',
    title: 'Introduction to Financial Wellness',
    date: '2025-07-20',
    image: `${IMG}/18001300-9.webp`,
    category: 'financial',
    excerpt:
      'Financial wellness is managing your money with confidence, less stress and a plan for your goals. Budgeting, conscious spending, saving and income growth.',
    body: [
      { type: 'h2', text: 'Definition & Expanded Focus' },
      { type: 'h3', text: 'Definition' },
      { type: 'p', text: 'Financial wellness is about managing your finances with confidence, reducing stress and planning for your goals.' },
      { type: 'h3', text: 'Expanded focus' },
      {
        type: 'list',
        items: [
          'Budgeting and money-mindset coaching',
          'Saving for self-care, emergencies and investments',
          'Financial literacy education',
          'Conscious spending aligned with your values',
          'Income growth planning and wealth empowerment',
        ],
      },
      { type: 'h2', text: 'What It Includes' },
      { type: 'h3', text: 'Budgeting & daily planning' },
      {
        type: 'p',
        text: 'Simple, clear financial planning tools tailored to real-life needs, whether you’re managing household expenses, personal savings or a business. We help you track spending and reduce financial stress.',
      },
      { type: 'h3', text: 'Conscious spending' },
      {
        type: 'p',
        text: 'Learn to spend with intention, in line with Islamic values, self-worth and long-term goals. Includes support in identifying spending triggers and planning for family support.',
      },
      { type: 'h3', text: 'Money mindset reset' },
      {
        type: 'p',
        text: 'Address the internal beliefs that may limit your financial growth. Through faith-based coaching and self-worth exploration, we help you build a mindset rooted in trust and confidence, not fear or scarcity.',
      },
      { type: 'h3', text: 'Saving & emergency security' },
      {
        type: 'p',
        text: 'Whether you’re building a wedding fund, a family backup plan or a self-care budget, we guide you in creating a smart savings structure that respects your needs today and prepares you for tomorrow.',
      },
      { type: 'h3', text: 'Income growth' },
      {
        type: 'p',
        text: 'Career counseling and income-expansion tools to help you ask for a raise, build a business, grow consulting work or find creative income streams, all while protecting your energy and balance.',
      },
      { type: 'h3', text: 'Financial empowerment' },
      {
        type: 'p',
        text: 'Dedicated programs for Emirati employees seeking financial literacy, investment basics, negotiation skills or long-term family wealth planning. Includes private sessions, safe circles and mentorship options.',
      },
      { type: 'h2', text: 'Targeted Outcomes' },
      {
        type: 'list',
        ordered: true,
        items: [
          'Clarity and confidence in managing spending, saving and zakat',
          'Greater emotional freedom around money and decision-making',
          'Stronger alignment between income and personal or religious values',
          'A better ability to invest in long-term dreams and short-term joys',
          'More confidence in earning, asking and negotiating fairly',
          'A deeper sense of independence, provision and self-respect',
        ],
      },
    ],
  },

  {
    slug: 'introduction-to-environmental-wellness',
    title: 'Introduction to Environmental Wellness',
    date: '2025-07-20',
    image: `${IMG}/18001300-10.webp`,
    category: 'environmental',
    excerpt:
      'Environmental wellness is about the spaces you live and work in and how they affect your health. Eco-conscious living, digital detox, healthy design and nature.',
    audio: `${MP3}/Beyond_Green__Unlocking_Environmental_Wellness_for_a_Healthier_You-1.mp3`,
    body: [
      { type: 'h2', text: 'Definition & Expanded Focus' },
      { type: 'h3', text: 'Definition' },
      { type: 'p', text: 'Environmental wellness refers to the spaces you inhabit and their effect on your physical and emotional health.' },
      { type: 'h3', text: 'Expanded focus' },
      {
        type: 'list',
        items: [
          'Eco-conscious living and sustainable choices',
          'Home detox (removing toxins, plastics and chemicals)',
          'Better sound, light and air quality',
          'Digital space management and tech boundaries',
          'Designing restorative spaces (for sleep, work and creativity)',
        ],
      },
      { type: 'h2', text: 'What It Includes' },
      { type: 'h3', text: 'Eco-conscious living' },
      {
        type: 'p',
        text: 'Education and tips on sustainable habits that align with the UAE’s environmental values, including less plastic, ethical consumption, and mindful energy and water use at home and at work.',
      },
      { type: 'h3', text: 'Digital space detox' },
      {
        type: 'p',
        text: 'Helping professionals clean up their digital environments: managing phone addiction, reducing screen time, decluttering virtual files and setting healthier tech boundaries to protect mental clarity.',
      },
      { type: 'h3', text: 'Environmental harmony' },
      {
        type: 'p',
        text: 'Improving the physical atmosphere of your spaces, such as lighting, sound, temperature and scent, to reduce anxiety, lift your mood, and enhance productivity and comfort.',
      },
      { type: 'h3', text: 'Home & office wellness design' },
      {
        type: 'p',
        text: 'Practical design principles for organizing your space to encourage movement and restoration, including natural light, green elements and ergonomic comfort for long hours at a desk or a remote setup.',
      },
      { type: 'h3', text: 'Environmental toxin awareness' },
      {
        type: 'p',
        text: 'Support in identifying and reducing exposure to common environmental stressors (harsh chemicals, air pollutants, artificial fragrances) through safer product choices and ventilation tips.',
      },
      { type: 'h3', text: 'Nature connection' },
      {
        type: 'p',
        text: 'Regular time with the natural world, such as mindful beach walks, desert meditation or greenery breaks, to ground your nervous system and reconnect with your roots.',
      },
      { type: 'h2', text: 'Targeted Outcomes' },
      {
        type: 'list',
        ordered: true,
        items: [
          'Healthier indoor spaces that support relaxation, creativity and clarity',
          'Less overstimulation and screen fatigue from digital clutter',
          'More mindful daily habits, aligned with sustainability and faith-based stewardship',
          'Stronger emotional regulation through better sensory environments',
          'A closer connection to nature, peace and grounding in daily routines',
          'Less exposure to harmful toxins and environmental triggers at home or at work',
        ],
      },
    ],
  },

  {
    slug: 'introduction-to-occupational-wellness',
    title: 'Introduction to Occupational Wellness',
    date: '2025-07-20',
    image: `${IMG}/img180.webp`,
    category: 'occupational',
    excerpt:
      'Occupational wellness is satisfaction, achievement and purpose in your work. Purpose coaching, work-life integration, career transitions and entrepreneurial support.',
    audio: `${MP3}/Beyond_the_9-to-5__Redefining_Success_and_Fulfillment_Through_Occupational_Wellness.mp3`,
    body: [
      { type: 'h2', text: 'Definition & Expanded Focus' },
      { type: 'h3', text: 'Definition' },
      { type: 'p', text: 'Occupational wellness involves satisfaction, achievement and purpose in your work and daily responsibilities.' },
      { type: 'h3', text: 'Expanded focus' },
      {
        type: 'list',
        items: [
          'Career purpose alignment and leadership training',
          'Work-life balance and time-energy management',
          'Career coaching and transition support',
          'Fulfillment in caregiving roles or professional ambitions',
          'Support for entrepreneurs and new businesses',
        ],
      },
      { type: 'h2', text: 'What It Includes' },
      { type: 'h3', text: 'Purpose coaching' },
      {
        type: 'p',
        text: 'Guided sessions that help you discover or reconnect with your career goals, align them with your values, and shape a meaningful professional journey, whether you’re in government or entrepreneurship.',
      },
      { type: 'h3', text: 'Communication development' },
      {
        type: 'p',
        text: 'Practical coaching to build leadership presence, emotional intelligence, public speaking and professional influence, especially for those growing into decision-making and visionary roles.',
      },
      { type: 'h3', text: 'Work-life integration tools' },
      {
        type: 'p',
        text: 'Strategies to manage time, energy and boundaries between work, family and self. Includes culturally respectful tips for honoring your responsibilities at home while keeping professional excellence.',
      },
      { type: 'h3', text: 'Fulfillment' },
      {
        type: 'p',
        text: 'Helping you find personal value and confidence in your role, whether you’re caregiving, managing teams, studying or leading, with tools to reduce burnout and bring more joy to everyday tasks.',
      },
      { type: 'h3', text: 'Career transitions' },
      {
        type: 'p',
        text: 'Support through promotions, career changes or a return to work after time off (e.g. maternity leave). Includes confidence-building, resume support and career path planning for long-term growth.',
      },
      { type: 'h3', text: 'Entrepreneurial empowerment' },
      {
        type: 'p',
        text: 'Specialized guidance for Emirati professionals interested in starting or expanding their own business, including mindset support, wellness planning and stress management for founders.',
      },
      { type: 'h2', text: 'Targeted Outcomes' },
      {
        type: 'list',
        ordered: true,
        items: [
          'More clarity about your long-term career goals and personal calling',
          'Stronger confidence in leadership, teamwork and daily communication',
          'Greater balance between ambition, faith, family and well-being',
          'Less work-related stress, mental exhaustion or emotional overwhelm',
          'Renewed energy and motivation in daily tasks and long-term vision',
          'Empowered growth as a leader and change-maker in society',
        ],
      },
    ],
  },

  {
    slug: 'introduction-to-mental-wellness',
    title: 'Introduction to Mental Wellness',
    date: '2025-07-20',
    image: `${IMG}/img97.webp`,
    category: 'mental',
    excerpt:
      'Mental wellness is the ability to think clearly, learn, concentrate and stay mentally flexible. Focus training, mindset coaching, resilience and productivity balance.',
    body: [
      { type: 'h2', text: 'Definition & Expanded Focus' },
      { type: 'h3', text: 'Definition' },
      { type: 'p', text: 'Mental wellness is the ability to think clearly, learn new things, concentrate and stay mentally flexible.' },
      { type: 'h3', text: 'Expanded focus' },
      {
        type: 'list',
        items: [
          'Brain fitness training and neuroplasticity tools',
          'Digital detox and attention restoration',
          'Biofeedback for cognitive alignment',
          'Thought pattern rewiring and cognitive therapy',
          'Better memory, focus and mental endurance',
        ],
      },
      { type: 'h2', text: 'What It Includes' },
      { type: 'h3', text: 'Focus training' },
      {
        type: 'p',
        text: 'Programs designed to improve attention span, memory, decision-making and executive functioning, through practical exercises, mental stimulation tools and digital detox strategies.',
      },
      { type: 'h3', text: 'Brain-body synchronization' },
      {
        type: 'p',
        text: 'Neurofeedback, meditation techniques and guided visualizations to regulate brainwave activity, reduce anxiety and improve sleep quality, supporting sharp mental performance.',
      },
      { type: 'h3', text: 'Mindset coaching' },
      {
        type: 'p',
        text: 'Structured thought-reframing sessions that break limiting beliefs, self-doubt and mental fatigue. Ideal for professionals facing high expectations or leadership transitions.',
      },
      { type: 'h3', text: 'Resilience-building tools' },
      {
        type: 'p',
        text: 'Adapted stress exposure training, breath-based resets and positive psychology techniques to improve adaptability, problem-solving and mental stamina under pressure.',
      },
      { type: 'h3', text: 'Emotional-cognitive integration' },
      {
        type: 'p',
        text: 'Workshops and one-on-one support that link emotional awareness to mental clarity, so professionals can respond rather than react, and make decisions with confidence.',
      },
      { type: 'h3', text: 'Productivity balance' },
      {
        type: 'p',
        text: 'Time- and energy-alignment practices that balance productivity with essential mental rest. Includes workday rhythm planning, screen-time boundaries and structured recharge rituals.',
      },
      { type: 'h2', text: 'Targeted Outcomes' },
      {
        type: 'list',
        ordered: true,
        items: [
          'Sharper focus, better memory and faster decision-making in daily work',
          'Sustainable mental energy and clarity, without constant exhaustion',
          'Stronger mental agility for deadlines, meetings and multitasking',
          'More resilience through career transitions and personal challenges',
          'Empowered problem-solving and conflict resolution at work and at home',
          'A renewed sense of mental calm, cognitive confidence and career direction',
        ],
      },
    ],
  },

  {
    slug: 'introduction-to-physical-wellness',
    title: 'Introduction to Physical Wellness',
    date: '2025-07-20',
    image: `${IMG}/img96.webp`,
    category: 'physical',
    excerpt:
      'Physical wellness is the optimal functioning of your body and the daily practices that sustain your energy. Diagnostics, nutrition, movement, recovery and regenerative care.',
    audio: `${MP3}/Beyond_Not_Sick__Your_Personalized_Roadmap_to_Optimal_Physical_Wellness.mp3`,
    body: [
      { type: 'h2', text: 'Definition & Expanded Focus' },
      { type: 'h3', text: 'Definition' },
      {
        type: 'p',
        text: 'Physical wellness refers to the optimal functioning of the body, and the proactive, intentional practices that sustain energy, vitality and long-term function.',
      },
      { type: 'h3', text: 'Expanded focus' },
      {
        type: 'p',
        text: 'Physical wellness is the foundation of vibrant health and high performance. It’s about more than being free from illness: it’s about feeling energized, strong and confident in your body every day. Every person has a different biology, stage of life and lifestyle, so we offer individualized care plans rooted in science and compassion.',
      },
      { type: 'h2', text: 'What It Includes' },
      { type: 'h3', text: 'Functional diagnostics' },
      {
        type: 'p',
        text: 'Full-body health assessments that analyze hormone levels, nutrient deficiencies, inflammatory markers, gut microbiome composition, insulin sensitivity and metabolic rate.',
      },
      { type: 'h3', text: 'Bio-individual nutrition therapy' },
      {
        type: 'p',
        text: 'Food-as-medicine principles applied in personalized meal plans based on your metabolic needs, allergies and gut health, with plant-based, Mediterranean or anti-inflammatory options.',
      },
      { type: 'h3', text: 'Therapeutic exercise programs' },
      {
        type: 'p',
        text: 'Movement plans tailored to your goals, including strength and resistance training, yoga for hormonal balance, mobility rehab, pelvic floor strengthening and lymphatic drainage movement.',
      },
      { type: 'h3', text: 'Cellular & regenerative therapies' },
      { type: 'p', text: 'IV infusions (e.g. B12, vitamin C, NAD+), ozone and oxygen therapy, cryotherapy, and PRP or stem-cell support when indicated.' },
      { type: 'h3', text: 'Recovery & lifestyle optimization' },
      {
        type: 'p',
        text: 'Sleep coaching, stress recovery rituals, daily rhythm syncing (with the menstrual or circadian cycle), breathing techniques and posture education.',
      },
      { type: 'h3', text: 'Body composition' },
      {
        type: 'p',
        text: 'Periodic analysis of fat, muscle and bone metrics with medical-grade equipment, and solutions for spine health, chronic tension and postural correction to relieve pain and prevent injury.',
      },
      { type: 'h2', text: 'Targeted Outcomes' },
      {
        type: 'list',
        ordered: true,
        items: [
          'Revitalized energy and a better mood',
          'Weight and shape balance without restrictive dieting',
          'Better detoxification, immunity and cellular function',
          'Less inflammation, brain fog and PMS symptoms',
          'Stronger bones, joints and cardiovascular health',
          'Long-term disease prevention and anti-aging results',
        ],
      },
    ],
  },
]
