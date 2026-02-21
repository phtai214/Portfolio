export type Language = 'en' | 'vi'

export interface Translations {
  // Navigation
  nav: {
    home: string
    about: string
    projects: string
    skills: string
    contact: string
  }
  // Hero Section
  hero: {
    welcome: string
    title: string
    bio: string
    techStack: string
    getInTouch: string
    viewProjects: string
    downloadCV: string
  }
  // Projects Section
  projects: {
    title: string
    subtitle: string
    viewDetails: string
    liveDemo: string
    sourceCode: string
    allProjects: string
    date: string
    teamSize: string
    role: string
    description: string
    features: string
    technologies: string
    metrics: string
  }
  // Skills Section
  skills: {
    title: string
    subtitle: string
    frontend: string
    backend: string
    database: string
    tools: string
    relatedProjects: string
    additionalTech: string
  }
  // About Section
  about: {
    title: string
    subtitle: string
    background: string
    education: string
    duration: string
    location: string
    gpa: string
    highlights: string
    contactInfo: string
  }
  // Contact Section
  contact: {
    title: string
    subtitle: string
    email: string
    phone: string
    location: string
    available: string
    availableForWork: string
    notAvailable: string
    sendMessage: string
    name: string
    namePlaceholder: string
    emailPlaceholder: string
    message: string
    messagePlaceholder: string
    send: string
    sending: string
    contactInfo: string
    formDescription: string
    viewProfile: string
    viewRepositories: string
    messageSuccess: string
    messageSuccessDesc: string
  }
  // Footer
  footer: {
    about: string
    quickLinks: string
    connect: string
    rightsReserved: string
    madeWith: string
  }
  // Common
  common: {
    loading: string
    error: string
    success: string
    readMore: string
    showLess: string
    all: string
  }
}

export const translations: Record<Language, Translations> = {
  en: {
    nav: {
      home: 'Home',
      about: 'About',
      projects: 'Projects',
      skills: 'Skills',
      contact: 'Contact',
    },
    hero: {
      welcome: 'Welcome to my portfolio',
      title: 'Software Engineer Intern',
      bio: 'Passionate software engineer with hands-on experience in full-stack development. Skilled in building scalable web applications and mobile apps using modern technologies. Team leader with proven ability to optimize performance and deliver high-quality solutions.',
      techStack: 'Technologies I work with',
      getInTouch: 'Get in Touch',
      viewProjects: 'View Projects',
      downloadCV: 'Download CV',
    },
    projects: {
      title: 'Featured Projects',
      subtitle: 'Showcase of my recent work and contributions',
      viewDetails: 'View Details',
      liveDemo: 'View Live Demo',
      sourceCode: 'View Source Code',
      allProjects: 'All Projects',
      date: 'Date',
      teamSize: 'Team Size',
      role: 'Role',
      description: 'Description',
      features: 'Key Features',
      technologies: 'Technologies',
      metrics: 'Metrics & Impact',
    },
    skills: {
      title: 'Skills & Technologies',
      subtitle: 'My technical expertise and proficiency levels',
      frontend: 'Frontend',
      backend: 'Backend',
      database: 'Database',
      tools: 'Tools',
      relatedProjects: 'Related Projects',
      additionalTech: 'Additional Technologies',
    },
    about: {
      title: 'About Me',
      subtitle: 'Get to know more about my background',
      background: 'Background',
      education: 'Education',
      duration: 'Duration',
      location: 'Location',
      gpa: 'GPA',
      highlights: 'Highlights',
      contactInfo: 'Contact Information',
    },
    contact: {
      title: 'Get In Touch',
      subtitle: "Let's work together on your next project",
      email: 'Email',
      phone: 'Phone',
      location: 'Location',
      available: 'Available',
      availableForWork: 'Available for opportunities',
      notAvailable: 'Currently not available',
      sendMessage: 'Send Message',
      name: 'Name',
      namePlaceholder: 'Your name',
      emailPlaceholder: 'your.email@example.com',
      message: 'Message',
      messagePlaceholder: 'Your message...',
      send: 'Send Message',
      sending: 'Sending...',
      contactInfo: 'Contact Information',
      formDescription: "Fill out the form below and I'll get back to you as soon as possible.",
      viewProfile: 'View Profile',
      viewRepositories: 'View Repositories',
      messageSuccess: 'Message sent!',
      messageSuccessDesc: "Thank you for reaching out. I'll get back to you soon.",
    },
    footer: {
      about: 'Software Engineer passionate about creating exceptional digital experiences.',
      quickLinks: 'Quick Links',
      connect: 'Connect',
      rightsReserved: 'All rights reserved.',
      madeWith: 'Made with',
    },
    common: {
      loading: 'Loading...',
      error: 'Error',
      success: 'Success',
      readMore: 'Read More',
      showLess: 'Show Less',
      all: 'All',
    },
  },
  vi: {
    nav: {
      home: 'Trang Chủ',
      about: 'Giới Thiệu',
      projects: 'Dự Án',
      skills: 'Kỹ Năng',
      contact: 'Liên Hệ',
    },
    hero: {
      welcome: 'Chào mừng đến với portfolio của tôi',
      title: 'Kỹ Sư Phần Mềm Thực Tập',
      bio: 'Kỹ sư phần mềm đam mê với kinh nghiệm thực tế trong phát triển full-stack. Có kỹ năng xây dựng ứng dụng web và mobile có khả năng mở rộng bằng công nghệ hiện đại. Trưởng nhóm với khả năng tối ưu hiệu suất và cung cấp giải pháp chất lượng cao.',
      techStack: 'Công nghệ tôi sử dụng',
      getInTouch: 'Liên Hệ',
      viewProjects: 'Xem Dự Án',
      downloadCV: 'Tải CV',
    },
    projects: {
      title: 'Dự Án Nổi Bật',
      subtitle: 'Tổng hợp các dự án gần đây và đóng góp của tôi',
      viewDetails: 'Xem Chi Tiết',
      liveDemo: 'Xem Demo',
      sourceCode: 'Xem Mã Nguồn',
      allProjects: 'Tất Cả Dự Án',
      date: 'Thời Gian',
      teamSize: 'Quy Mô',
      role: 'Vai Trò',
      description: 'Mô Tả',
      features: 'Tính Năng Chính',
      technologies: 'Công Nghệ',
      metrics: 'Chỉ Số & Tác Động',
    },
    skills: {
      title: 'Kỹ Năng & Công Nghệ',
      subtitle: 'Chuyên môn kỹ thuật và mức độ thành thạo của tôi',
      frontend: 'Frontend',
      backend: 'Backend',
      database: 'Cơ Sở Dữ Liệu',
      tools: 'Công Cụ',
      relatedProjects: 'Dự Án Liên Quan',
      additionalTech: 'Công Nghệ Khác',
    },
    about: {
      title: 'Về Tôi',
      subtitle: 'Tìm hiểu thêm về lý lịch của tôi',
      background: 'Giới Thiệu',
      education: 'Học Vấn',
      duration: 'Thời Gian',
      location: 'Địa Điểm',
      gpa: 'Điểm TB',
      highlights: 'Điểm Nổi Bật',
      contactInfo: 'Thông Tin Liên Hệ',
    },
    contact: {
      title: 'Liên Hệ',
      subtitle: 'Hãy cùng làm việc trên dự án tiếp theo của bạn',
      email: 'Email',
      phone: 'Điện Thoại',
      location: 'Địa Chỉ',
      available: 'Sẵn Sàng',
      availableForWork: 'Sẵn sàng cho cơ hội mới',
      notAvailable: 'Hiện không có sẵn',
      sendMessage: 'Gửi Tin Nhắn',
      name: 'Tên',
      namePlaceholder: 'Tên của bạn',
      emailPlaceholder: 'email.cua.ban@example.com',
      message: 'Tin Nhắn',
      messagePlaceholder: 'Tin nhắn của bạn...',
      send: 'Gửi Tin Nhắn',
      sending: 'Đang gửi...',
      contactInfo: 'Thông Tin Liên Hệ',
      formDescription: 'Điền vào form bên dưới và tôi sẽ phản hồi bạn sớm nhất có thể.',
      viewProfile: 'Xem Hồ Sơ',
      viewRepositories: 'Xem Kho Mã Nguồn',
      messageSuccess: 'Đã gửi tin nhắn!',
      messageSuccessDesc: 'Cảm ơn bạn đã liên hệ. Tôi sẽ phản hồi bạn sớm.',
    },
    footer: {
      about: 'Kỹ sư phần mềm đam mê tạo ra những trải nghiệm kỹ thuật số đặc biệt.',
      quickLinks: 'Liên Kết Nhanh',
      connect: 'Kết Nối',
      rightsReserved: 'Bảo lưu mọi quyền.',
      madeWith: 'Được tạo với',
    },
    common: {
      loading: 'Đang tải...',
      error: 'Lỗi',
      success: 'Thành công',
      readMore: 'Đọc Thêm',
      showLess: 'Thu Gọn',
      all: 'Tất Cả',
    },
  },
}
