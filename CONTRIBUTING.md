# Contributing to Agroic Marketplace

Thank you for your interest in contributing to Agroic! This document provides guidelines and information for contributors.

## 🤝 How to Contribute

### Reporting Issues

Before creating an issue, please:
1. Check if the issue already exists
2. Use the issue templates provided
3. Provide detailed information about the problem
4. Include steps to reproduce the issue

### Suggesting Enhancements

We welcome feature suggestions! Please:
1. Check existing feature requests
2. Provide a clear description of the proposed feature
3. Explain why this feature would be beneficial
4. Consider implementation complexity

## 🚀 Getting Started

### Prerequisites

- Node.js (v14.6 or higher)
- npm or yarn
- MongoDB
- Git

### Development Setup

1. **Fork the repository**
   ```bash
   # Click the "Fork" button on GitHub
   ```

2. **Clone your fork**
   ```bash
   git clone https://github.com/yourusername/agroic-marketplace.git
   cd agroic-marketplace
   ```

3. **Add upstream remote**
   ```bash
   git remote add upstream https://github.com/originalowner/agroic-marketplace.git
   ```

4. **Install dependencies**
   ```bash
   npm install
   cd frontend
   npm install
   cd ..
   ```

5. **Set up environment variables**
   ```bash
   # Create .env file in root directory
   cp .env.example .env
   
   # Create .env file in frontend directory
   cd frontend
   cp .env.example .env
   cd ..
   ```

6. **Start development servers**
   ```bash
   npm run dev
   ```

## 📝 Development Guidelines

### Code Style

- Use consistent indentation (2 spaces)
- Follow existing naming conventions
- Write meaningful variable and function names
- Add comments for complex logic
- Keep functions small and focused

### Git Workflow

1. **Create a feature branch**
   ```bash
   git checkout -b feature/your-feature-name
   ```

2. **Make your changes**
   - Write clean, readable code
   - Add tests for new features
   - Update documentation if needed

3. **Commit your changes**
   ```bash
   git add .
   git commit -m "Add: descriptive commit message"
   ```

4. **Push to your fork**
   ```bash
   git push origin feature/your-feature-name
   ```

5. **Create a Pull Request**
   - Use the PR template
   - Provide a clear description
   - Link related issues

### Commit Message Format

Use the following format for commit messages:

```
type: brief description

Detailed description of changes (optional)

Closes #issue-number
```

Types:
- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation changes
- `style`: Code style changes
- `refactor`: Code refactoring
- `test`: Adding or updating tests
- `chore`: Maintenance tasks

### Testing

- Write unit tests for new features
- Test your changes thoroughly
- Ensure all existing tests pass
- Test in different browsers if applicable

## 🏗 Project Structure

### Backend Structure
```
backend/
├── config/          # Database and app configuration
├── controllers/     # Route handlers
├── middleware/      # Custom middleware
├── models/          # Database models
├── routes/          # API routes
├── utils/           # Utility functions
└── server.js        # Main server file
```

### Frontend Structure
```
frontend/src/
├── components/      # Reusable UI components
├── screens/         # Page components
├── actions/         # Redux actions
├── reducers/        # Redux reducers
├── constants/       # Application constants
└── App.js          # Main App component
```

## 🐛 Bug Reports

When reporting bugs, please include:

1. **Environment Information**
   - Operating System
   - Node.js version
   - Browser version (if frontend issue)

2. **Steps to Reproduce**
   - Clear, numbered steps
   - Expected behavior
   - Actual behavior

3. **Additional Context**
   - Screenshots if applicable
   - Error messages
   - Relevant code snippets

## ✨ Feature Requests

When suggesting features:

1. **Problem Description**
   - What problem does this solve?
   - Who would benefit from this feature?

2. **Proposed Solution**
   - How should this work?
   - Any design considerations?

3. **Alternatives Considered**
   - Other solutions you've thought about
   - Why this approach is better

## 📋 Pull Request Process

### Before Submitting

- [ ] Code follows project style guidelines
- [ ] Self-review completed
- [ ] Tests added/updated
- [ ] Documentation updated
- [ ] No merge conflicts
- [ ] All tests passing

### PR Description Template

```markdown
## Description
Brief description of changes

## Type of Change
- [ ] Bug fix
- [ ] New feature
- [ ] Breaking change
- [ ] Documentation update

## Testing
- [ ] Tests added/updated
- [ ] All tests pass
- [ ] Manual testing completed

## Screenshots (if applicable)
Add screenshots here

## Checklist
- [ ] Code follows style guidelines
- [ ] Self-review completed
- [ ] Documentation updated
- [ ] No merge conflicts
```

## 🏷 Labels

We use labels to categorize issues and PRs:

- `bug`: Something isn't working
- `enhancement`: New feature or request
- `documentation`: Improvements to documentation
- `good first issue`: Good for newcomers
- `help wanted`: Extra attention is needed
- `question`: Further information is requested

## 💬 Communication

- Use GitHub issues for bug reports and feature requests
- Use GitHub discussions for general questions
- Be respectful and constructive
- Follow the code of conduct

## 📚 Resources

- [React Documentation](https://reactjs.org/docs)
- [Node.js Documentation](https://nodejs.org/docs)
- [MongoDB Documentation](https://docs.mongodb.com)
- [Express.js Documentation](https://expressjs.com)

## 🎯 Areas for Contribution

We especially welcome contributions in these areas:

- **Frontend UI/UX**: Improve user interface and experience
- **Backend API**: Enhance API endpoints and performance
- **Testing**: Add comprehensive test coverage
- **Documentation**: Improve code and user documentation
- **Performance**: Optimize application performance
- **Security**: Enhance security measures
- **Accessibility**: Improve accessibility features

## 📞 Getting Help

If you need help:

1. Check existing issues and discussions
2. Read the documentation
3. Ask questions in GitHub discussions
4. Contact maintainers if needed

## 🙏 Recognition

Contributors will be recognized in:
- README.md contributors section
- Release notes
- Project documentation

Thank you for contributing to Agroic! 🚀
