import { fireEvent, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { vi } from 'vitest';
import App from '../App';
import { CustomCursor } from '../components/CustomCursor';
import { PROFILE } from '../data/portfolioData';

vi.mock('../components/HeroScene', () => ({
  default: () => <div data-testid="hero-3d-scene">3D Scene Mock</div>,
}));

function mockMatchMedia(overrides: Record<string, boolean>) {
  Object.defineProperty(window, 'matchMedia', {
    writable: true,
    configurable: true,
    value: vi.fn().mockImplementation((query: string) => ({
      matches: Boolean(overrides[query]),
      media: query,
      onchange: null,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      addListener: vi.fn(),
      removeListener: vi.fn(),
      dispatchEvent: vi.fn(),
    })),
  });
}

describe('Portfolio App', () => {
  beforeEach(() => {
    mockMatchMedia({ '(pointer: fine)': true, '(pointer: coarse)': false });
  });

  it('renders hero identity, CTAs, and external links safely', () => {
    render(<App />);

    expect(screen.getByRole('heading', { level: 1, name: /Charchit Panchal/i })).toBeInTheDocument();
    expect(screen.getByText(/Software Engineer \| AI & ML Developer/i)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Explore Projects/i })).toHaveAttribute('href', '#projects');

    const resumeLinks = screen.getAllByRole('link', { name: /Resume/i });
    expect(resumeLinks.length).toBeGreaterThanOrEqual(2);
    for (const link of resumeLinks) {
      expect(link).toHaveAttribute('href', '/Charchit_Panchal_Resume.pdf');
      expect(link).toHaveAttribute('target', '_blank');
      expect(link).toHaveAttribute('rel', 'noopener noreferrer');
    }

    const downloadResumeBtn = screen.getByRole('link', { name: /Download Resume/i });
    expect(downloadResumeBtn).toHaveAttribute('download', 'Charchit_Panchal_Resume.pdf');
  });

  it('toggles mobile navigation menu with accessible aria-expanded state', async () => {
    const user = userEvent.setup();
    render(<App />);

    const menuButton = screen.getByRole('button', { name: /Open navigation menu/i });
    expect(menuButton).toHaveAttribute('aria-expanded', 'false');

    await user.click(menuButton);
    expect(menuButton).toHaveAttribute('aria-expanded', 'true');
    expect(document.getElementById('mobile-nav-menu')).toBeInTheDocument();

    await user.keyboard('{Escape}');
    expect(menuButton).toHaveAttribute('aria-expanded', 'false');
  });

  it('displays only the three verified AI/engineering projects without placeholder previews or unavailable demo text', () => {
    render(<App />);

    const projectsSection = document.getElementById('projects')!;
    expect(within(projectsSection).getByRole('heading', { name: 'API Monitor' })).toBeInTheDocument();
    expect(within(projectsSection).getByRole('heading', { name: 'AI Dependency' })).toBeInTheDocument();
    expect(within(projectsSection).getByRole('heading', { name: 'Defect Prediction' })).toBeInTheDocument();

    expect(within(projectsSection).queryByRole('img')).not.toBeInTheDocument();
    expect(screen.queryByText(/Placeholder preview/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/No live demo deployed/i)).not.toBeInTheDocument();

    expect(screen.queryByText(/ATM Management System/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/Student Management System/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/Employee Management System/i)).not.toBeInTheDocument();

    const repoLinks = within(projectsSection).getAllByRole('link', { name: /View Repository/i });
    expect(repoLinks).toHaveLength(3);
    expect(repoLinks[0]).toHaveAttribute('href', 'https://github.com/charchitpanchal/api-moniter');
    expect(repoLinks[1]).toHaveAttribute('href', 'https://github.com/charchitpanchal/ai-dependency-analysis');
    expect(repoLinks[2]).toHaveAttribute('href', 'https://github.com/charchitpanchal/DefectPrediction');
  });

  it('uses direct Gmail compose URL and Copy Email action without EmailJS or forms', async () => {
    const user = userEvent.setup();
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, 'clipboard', {
      value: { writeText },
      configurable: true,
    });

    render(<App />);

    expect(document.querySelector('form')).toBeNull();

    const emailLink = screen.getByRole('link', { name: /Email Me/i });
    expect(emailLink).toHaveAttribute('href', PROFILE.gmailComposeUrl);
    expect(emailLink).toHaveAttribute('target', '_blank');
    expect(emailLink).toHaveAttribute('rel', 'noopener noreferrer');

    const copyBtn = screen.getByRole('button', { name: /Copy Email/i });
    await user.click(copyBtn);

    expect(writeText).toHaveBeenCalledWith(PROFILE.email);
    expect(screen.getByRole('button', { name: /Copied!/i })).toBeInTheDocument();
  });

  it('displays all six verified skill categories without the removed verification caption', () => {
    render(<App />);

    const skillsSection = document.getElementById('skills')!;
    expect(
      within(skillsSection).queryByText(/Verified from portfolio, resumes & project repositories/i)
    ).not.toBeInTheDocument();

    for (const heading of [
      'Programming Languages',
      'Frontend Development',
      'Backend Development',
      'Artificial Intelligence & ML',
      'Databases',
      'Developer Tools',
    ]) {
      expect(within(skillsSection).getByRole('heading', { name: heading })).toBeInTheDocument();
    }
  });

  it('renders CustomCursor on fine pointers with click ripple and disables on touch or reduced motion', () => {
    const { unmount } = render(<CustomCursor />);
    expect(screen.getByTestId('custom-cursor')).toBeInTheDocument();
    expect(document.body).toHaveClass('custom-cursor-active');

    fireEvent.mouseDown(window, { clientX: 120, clientY: 160 });
    expect(document.querySelector('.cursor-ripple')).toBeInTheDocument();
    unmount();

    mockMatchMedia({ '(pointer: fine)': false, '(pointer: coarse)': true });
    const touchRender = render(<CustomCursor />);
    expect(screen.queryByTestId('custom-cursor')).not.toBeInTheDocument();
    touchRender.unmount();

    mockMatchMedia({
      '(pointer: fine)': true,
      '(pointer: coarse)': false,
      '(prefers-reduced-motion: reduce)': true,
    });
    render(<CustomCursor />);
    expect(screen.queryByTestId('custom-cursor')).not.toBeInTheDocument();
  });
});
